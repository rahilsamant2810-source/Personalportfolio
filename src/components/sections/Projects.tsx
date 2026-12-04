"use client";

import { motion } from "framer-motion";
import { GitBranch, ExternalLink, Play, Layers, Zap, Cpu, Box, Wrench } from "lucide-react";
import { cn, getCategoryColor, getCategoryLabel } from "@/lib/utils";
import { Project } from "@/lib/types";

interface ProjectsProps {
  projects: Project[];
}

const categoryIcons = {
  uav: Zap,
  embedded: Cpu,
  mechanical: Wrench,
  cad: Layers,
  electronics: Box,
  other: Box,
};

export function Projects({ projects }: ProjectsProps) {
  const publishedProjects = projects.filter(p => p.is_published).sort((a, b) => a.order - b.order);

  if (publishedProjects.length === 0) {
    return (
      <section id="projects" className="relative section-container" aria-labelledby="projects-heading">
        <div className="text-center py-12">
          <div className="glass-card p-12 max-w-md mx-auto">
            <Layers className="h-16 w-16 mx-auto text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Projects Yet</h3>
            <p className="text-slate-400">Add projects from the admin dashboard to showcase them here.</p>
          </div>
        </div>
      </section>
    );
  }

  const categories = [...new Set(publishedProjects.map(p => p.category))];

  return (
    <section id="projects" className="relative section-container" aria-labelledby="projects-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <Layers className="h-4 w-4" />
            Projects
          </motion.span>
          <motion.h2
            id="projects-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Engineering Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            UAVs, embedded systems, mechanical designs, and CAD models showcasing practical engineering skills
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mb-12 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label="Project categories"
        >
          <button
            role="tab"
            aria-selected={true}
            className="btn-primary text-sm px-4 py-2"
          >
            All Projects
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={false}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                "bg-slate-800 text-slate-300 hover:text-foreground hover:bg-slate-700",
                "border border-card-border"
              )}
            >
              {getCategoryLabel(cat)}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {publishedProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={cn(
                "glass-card overflow-hidden relative group",
                "hover:border-primary/50 transition-all duration-500",
                "flex flex-col"
              )}
            >
              <div className="relative aspect-video overflow-hidden bg-background">
                {project.images[0] ? (
                  <img
                    src={project.images[0]}
                    alt={`${project.title} preview`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-transparent">
                    {(() => {
                      const IconComponent = categoryIcons[project.category];
                      return IconComponent ? <IconComponent className="h-16 w-16 text-primary/50" /> : null;
                    })()}
                  </div>
                )}
                
                <div className="absolute top-4 left-4 right-4 flex justify-between">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium",
                    getCategoryColor(project.category)
                  )}>
                    {getCategoryLabel(project.category)}
                  </span>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium",
                    project.status === 'completed' && 'bg-green-500/20 text-green-400 border-green-500/30',
                    project.status === 'in-progress' && 'bg-amber-500/20 text-amber-400 border-amber-500/30',
                    project.status === 'planned' && 'bg-slate-500/20 text-slate-400 border-slate-500/30',
                    "border"
                  )}>
                    {project.status.replace('-', ' ')}
                  </span>
                </div>

                {project.featured && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 px-3 py-1 bg-primary/90 text-primary-foreground rounded-full text-xs font-medium">
                    <Zap className="h-3 w-3 animate-pulse" />
                    Featured
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-sm text-slate-400 mb-4 flex-1 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 6 && (
                    <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs font-medium">
                      +{project.technologies.length - 6}
                    </span>
                  )}
                </div>

                {project.cad_models.length > 0 && (
                  <div className="mb-4 p-3 bg-primary/5 rounded-lg border border-primary/10">
                    <div className="flex items-center gap-2 text-sm text-primary mb-2">
                      <Layers className="h-4 w-4" />
                      <span className="font-medium">{project.cad_models.length} CAD Model{project.cad_models.length !== 1 ? 's' : ''}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.cad_models.slice(0, 3).map((model) => (
                        <span key={model.id} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          {model.name}
                        </span>
                      ))}
                      {project.cad_models.length > 3 && (
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs">
                          +{project.cad_models.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 mt-auto pt-4 border-t border-card-border">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary text-sm flex items-center gap-1"
                        aria-label={`View ${project.title} on GitHub`}
                      >
                        <GitBranch className="h-4 w-4" />
                        Code
                      </a>
                    )}
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm flex items-center gap-1"
                      aria-label={`View ${project.title} live demo`}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  )}
                  {project.video_url && (
                    <a
                      href={project.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm flex items-center gap-1"
                      aria-label={`Watch ${project.title} video`}
                    >
                      <Play className="h-4 w-4" />
                      Video
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}