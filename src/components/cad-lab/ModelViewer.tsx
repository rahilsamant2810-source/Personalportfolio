"use client";

import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { 
  OrbitControls, 
  Environment, 
  Stage, 
  ContactShadows,
  Html,
  useGLTF
} from "@react-three/drei";
import * as THREE from "three";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js";
import { cn } from "@/lib/utils";
import { CadModel } from "@/lib/types";

interface ModelViewerProps {
  model: CadModel;
  className?: string;
  onLoad?: () => void;
  onError?: (error: Error) => void;
}

function ModelContent({ model, onLoad, onError }: { model: CadModel; onLoad?: () => void; onError?: (error: Error) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<Error | null>(null);
  const { camera } = useThree();

  const fileUrl = model.file_url;
  const fileType = model.file_type;

  let gltfScene: THREE.Group | null = null;
  let stlGeometry: THREE.BufferGeometry | null = null;
  let objGroup: THREE.Group | null = null;

  try {
    if (fileType === 'gltf' || fileType === 'glb') {
      const gltf = useGLTF(fileUrl, true);
      gltfScene = gltf.scene;
    } else if (fileType === 'stl') {
      stlGeometry = useLoader(STLLoader, fileUrl) as THREE.BufferGeometry;
    } else if (fileType === 'obj') {
      objGroup = useLoader(OBJLoader, fileUrl) as THREE.Group;
    }
  } catch (error) {
    setLoadError(error as Error);
  }

  useEffect(() => {
    if (gltfScene || stlGeometry || objGroup) {
      setIsLoaded(true);
      onLoad?.();
    }
  }, [gltfScene, stlGeometry, objGroup, onLoad]);

  useEffect(() => {
    if (loadError) {
      onError?.(loadError);
    }
  }, [loadError, onError]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
  });

  if (loadError) {
    return (
      <group ref={groupRef}>
        <Html
          center
          fullscreen
          distanceFactor={10}
          className="text-center p-4 text-red-400"
        >
          <div className="glass-card p-4 rounded-lg max-w-xs">
            <p className="text-sm">Failed to load model</p>
            <p className="text-xs text-slate-400 mt-1">{loadError.message}</p>
          </div>
        </Html>
      </group>
    );
  }

  if (!isLoaded) {
    return (
      <group ref={groupRef}>
        <Html
          center
          fullscreen
          distanceFactor={10}
          className="text-center"
        >
          <div className="flex flex-col items-center gap-2 text-primary">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm">Loading {model.name}...</p>
          </div>
        </Html>
      </group>
    );
  }

  return (
    <group ref={groupRef} dispose={null}>
      {gltfScene && (
        <primitive object={gltfScene} />
      )}
      {stlGeometry && (
        <mesh
          geometry={stlGeometry}
          material={new THREE.MeshStandardMaterial({ 
            color: 0x4a90d9,
            metalness: 0.7,
            roughness: 0.3,
            side: THREE.DoubleSide,
          })}
          castShadow
          receiveShadow
        />
      )}
      {objGroup && (
        <primitive object={objGroup} />
      )}
    </group>
  );
}

export function ModelViewer({ model, className, onLoad, onError }: ModelViewerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("aspect-video rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 border border-card-border flex items-center justify-center", className)}>
        <div className="text-center text-slate-500">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2" />
          <p className="text-sm">Initializing viewer...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-card-border", className)}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 40 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        style={{ outline: 'none' }}
      >
        <Suspense fallback={null}>
          <Stage
            environment="city"
            intensity={1.5}
            shadows
          >
            <ModelContent model={model} onLoad={onLoad} onError={onError} />
          </Stage>
        </Suspense>
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={1}
          maxDistance={20}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center px-4 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono">{model.file_type.toUpperCase()}</span>
          <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
            {model.category}
          </span>
        </div>
        <div className="pointer-events-auto flex items-center gap-2 text-xs text-slate-500">
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">LMB</kbd>
          <span>Rotate</span>
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">RMB</kbd>
          <span>Pan</span>
          <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700">Scroll</kbd>
          <span>Zoom</span>
        </div>
      </div>
    </div>
  );
}

interface ModelGridProps {
  models: CadModel[];
  className?: string;
}

export function ModelGrid({ models, className }: ModelGridProps) {
  if (models.length === 0) {
    return (
      <div className={cn("glass-card p-12 text-center rounded-2xl", className)}>
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
          <svg className="h-8 w-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">No Models Available</h3>
        <p className="text-slate-400">Upload CAD models from the admin dashboard to showcase them here.</p>
      </div>
    );
  }

  return (
    <div className={cn("grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", className)}>
      {models.map((model) => (
        <article key={model.id} className="group glass-card overflow-hidden flex flex-col">
          <div className="relative aspect-video overflow-hidden">
            {model.thumbnail_url ? (
              <img
                src={model.thumbnail_url}
                alt={model.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
                <svg className="h-12 w-12 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
            )}
            <div className="absolute top-3 left-3 right-3 flex justify-between">
              <span className="px-2 py-1 bg-primary/20 text-primary rounded-full text-xs font-medium">
                {model.file_type.toUpperCase()}
              </span>
              <span className={cn(
                "px-2 py-1 rounded-full text-xs font-medium",
                model.category === 'aircraft' && 'bg-blue-500/20 text-blue-400',
                model.category === 'drone' && 'bg-emerald-500/20 text-emerald-400',
                model.category === 'engine' && 'bg-orange-500/20 text-orange-400',
                model.category === 'mechanical' && 'bg-slate-500/20 text-slate-400',
                model.category === 'structural' && 'bg-amber-500/20 text-amber-400',
              )}>
                {model.category}
              </span>
            </div>
          </div>
          <div className="p-4 flex-1 flex flex-col">
            <h4 className="font-semibold text-foreground mb-1 truncate">{model.name}</h4>
            <p className="text-sm text-slate-400 mb-3 line-clamp-2 flex-1">{model.description}</p>
            {model.dimensions && (
              <div className="flex items-center gap-4 text-xs text-slate-500 border-t border-card-border pt-3">
                <span>X: {model.dimensions.x.toFixed(1)}mm</span>
                <span>Y: {model.dimensions.y.toFixed(1)}mm</span>
                <span>Z: {model.dimensions.z.toFixed(1)}mm</span>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

interface CadLabProps {
  models: CadModel[];
  categories: string[];
}

export function CadLab({ models, categories }: CadLabProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedModel, setSelectedModel] = useState<CadModel | null>(null);

  const filteredModels = activeCategory === 'all' 
    ? models 
    : models.filter(m => m.category === activeCategory);

  return (
    <section id="cad-lab" className="relative section-container" aria-labelledby="cad-lab-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
      <div className="relative z-10">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 text-primary text-sm font-medium mb-6">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            CAD Design Laboratory
          </span>
          <h2 id="cad-lab-heading" className="section-title">
            Interactive 3D Model Viewer
          </h2>
          <p className="section-subtitle mx-auto">
            Explore aircraft components, drone designs, and mechanical parts in real-time 3D
          </p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Model categories">
          <button
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeCategory === 'all'
                ? "btn-primary"
                : "bg-slate-800 text-slate-300 hover:text-foreground hover:bg-slate-700 border border-card-border"
            )}
          >
            All Models
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "bg-slate-800 text-slate-300 hover:text-foreground hover:bg-slate-700 border border-card-border"
              )}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <ModelGrid models={filteredModels} />

        {selectedModel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setSelectedModel(null)}>
            <div className="relative w-full max-w-4xl h-[80vh] max-h-[80vh] glass-card rounded-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
              <div className="absolute top-4 right-4 z-10">
                <button
                  onClick={() => setSelectedModel(null)}
                  className="p-2 rounded-lg glass-card text-slate-400 hover:text-foreground transition-colors"
                  aria-label="Close viewer"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <ModelViewer model={selectedModel} className="w-full h-full" />
              <div className="absolute bottom-4 left-4 right-4 px-4">
                <h3 className="text-lg font-bold text-foreground mb-2">{selectedModel.name}</h3>
                <p className="text-sm text-slate-400">{selectedModel.description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}