"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Box, Upload, Search, Filter, ChevronDown, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { getCategoryLabel, getCategoryColor } from "@/lib/utils";
import { CadModel } from "@/lib/types";

const mockModels: CadModel[] = [
  { id: "1", project_id: "1", name: "UAV Fuselage", description: "Main fuselage structure with equipment bays", file_url: "/models/uav-fuselage.glb", file_type: "glb", thumbnail_url: "/models/thumbs/uav-fuselage.jpg", category: "aircraft", dimensions: {x:800,y:150,z:120}, is_published: true, order: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "2", project_id: "1", name: "Wing Structure", description: "Main wing with spar and rib structure", file_url: "/models/uav-wing.glb", file_type: "glb", thumbnail_url: "/models/thumbs/uav-wing.jpg", category: "aircraft", dimensions: {x:2000,y:300,z:50}, is_published: true, order: 2, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "3", project_id: "2", name: "Flight Controller PCB", description: "4-layer PCB design for ESP32 flight controller", file_url: "/models/fc-pcb.step", file_type: "stl", thumbnail_url: "/models/thumbs/fc-pcb.jpg", category: "mechanical", dimensions: {x:50,y:50,z:10}, is_published: true, order: 3, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
];

const categories = ["aircraft", "drone", "engine", "mechanical", "structural", "other"];
const fileTypes = ["stl", "obj", "gltf", "glb"];

export default function CadModelsPage() {
  const [models, setModels] = useState<CadModel[]>(mockModels);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingModel, setEditingModel] = useState<CadModel | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<CadModel> & { dimensions: { x: number; y: number; z: number } }>({
    project_id: "", name: "", description: "", file_url: "", file_type: "glb",
    thumbnail_url: "", category: "aircraft", dimensions: {x:0,y:0,z:0}, is_published: true, order: models.length + 1,
  });

  const filtered = models.filter((m) => {
    const ms = m.name.toLowerCase().includes(searchQuery.toLowerCase()) || m.description.toLowerCase().includes(searchQuery.toLowerCase());
    const mc = categoryFilter === "all" || m.category === categoryFilter;
    return ms && mc;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 500));
    if (editingModel) setModels(p => p.map(m => m.id === editingModel.id ? {...m, ...formData, updated_at: new Date().toISOString()} : m));
    else setModels(p => [...p, {id: Date.now().toString(), ...formData, created_at: new Date().toISOString(), updated_at: new Date().toISOString()} as CadModel]);
    closeModals(); setIsSubmitting(false);
  };

  const handleEdit = (m: CadModel) => { setEditingModel(m); setFormData({project_id: m.project_id, name: m.name, description: m.description, file_url: m.file_url, file_type: m.file_type, thumbnail_url: m.thumbnail_url, category: m.category, dimensions: m.dimensions ?? {x:0,y:0,z:0}, is_published: m.is_published, order: m.order}); setIsCreateModalOpen(true); };
  const handleDelete = (id: string) => setDeletingId(id);
  const confirmDelete = () => { if (deletingId) { setModels(p => p.filter(m => m.id !== deletingId)); setDeletingId(null); } };
  const closeModals = () => { setIsCreateModalOpen(false); setEditingModel(null); setFormData({project_id: "", name: "", description: "", file_url: "", file_type: "glb", thumbnail_url: "", category: "aircraft", dimensions: {x:0,y:0,z:0}, is_published: true, order: models.length + 1}); };

  return (
    <div className="space-y-6">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-foreground flex items-center gap-2"><Box className="h-8 w-8 text-primary"/> CAD Models</h1><p className="text-slate-400 mt-1">Manage your 3D models and CAD files for the interactive viewer</p></div>
        <Button onClick={()=>{setEditingModel(null);setIsCreateModalOpen(true);}}><Plus className="mr-2 h-4 w-4"/> Add CAD Model</Button>
      </motion.div>

      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="glass-card rounded-xl border border-card-border overflow-hidden">
        <div className="p-4 border-b border-card-border flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500"/><input type="text" placeholder="Search models..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-card-border rounded-lg text-foreground placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"/></div>
          <div className="relative"><Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500"/><select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} className="pl-10 pr-10 py-2 bg-background border border-card-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none"><option value="all">All Categories</option>{categories.map(c=> <option key={c} value={c}>{getCategoryLabel(c)}</option>)}</select><ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 pointer-events-none"/></div>
        </div>
        <div className="divide-y divide-card-border">
          {filtered.length===0? (<div className="p-12 text-center"><Box className="h-16 w-16 mx-auto text-slate-500 mb-4"/><h3 className="text-lg font-semibold text-foreground mb-2">No CAD models found</h3><p className="text-slate-400">Upload your first 3D model.</p></div>) : (
            filtered.map((m,idx)=>(<motion.div key={m.id} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:idx*0.05}} className="p-4 hover:bg-white/5 transition-colors">
              <div className="flex items-start gap-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", getCategoryColor(m.category).replace("text-","bg-").replace("border-","border-"))}><Box className="h-6 w-6"/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div><div className="flex items-center gap-2"><h3 className="font-semibold text-foreground">{m.name}</h3><StatusBadge status={m.is_published?"published":"draft"}/><span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(m.category))}>{getCategoryLabel(m.category)}</span><span className="px-2 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium">{m.file_type.toUpperCase()}</span></div><p className="text-sm text-slate-500 mt-1">{m.description}</p>{m.dimensions && <p className="text-xs text-slate-400 mt-1 font-mono">Dim: {m.dimensions.x}×{m.dimensions.y}×{m.dimensions.z}mm</p>}</div>
                    <div className="flex items-center gap-2 flex-shrink-0"><Button variant="ghost" size="sm"><Eye className="h-4 w-4"/> Preview</Button></div>
                  </div>
                  <div className="flex items-center gap-2 mt-3"><Button variant="ghost" size="sm" onClick={()=>handleEdit(m)}><Edit className="h-4 w-4"/> Edit</Button><Button variant="ghost" size="sm" onClick={()=>handleDelete(m.id)}><Trash2 className="h-4 w-4 text-red-400"/> Delete</Button></div>
                </div>
              </div>
            </motion.div>))
          )}
        </div>
      </motion.div>

      <Modal isOpen={isCreateModalOpen} onClose={closeModals} title={editingModel?"Edit CAD Model":"Add CAD Model"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Model Name" value={formData.name||""} onChange={e=>setFormData({...formData,name:e.target.value})} placeholder="e.g., UAV Fuselage" required/>
          <Input label="Project ID" value={formData.project_id||""} onChange={e=>setFormData({...formData,project_id:e.target.value})} placeholder="Optional: link to project"/>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><select value={formData.category||"aircraft"} onChange={e=>setFormData({...formData,category:e.target.value as any})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary">{categories.map(c=><option key={c} value={c}>{getCategoryLabel(c)}</option>)}</select></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">File Type</label><select value={formData.file_type||"glb"} onChange={e=>setFormData({...formData,file_type:e.target.value as any})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary">{fileTypes.map(t=><option key={t} value={t}>{t.toUpperCase()}</option>)}</select></div>
          <Input label="File URL" type="url" value={formData.file_url||""} onChange={e=>setFormData({...formData,file_url:e.target.value})} placeholder="https://example.com/model.glb" required/>
          <Input label="Thumbnail URL" type="url" value={formData.thumbnail_url||""} onChange={e=>setFormData({...formData,thumbnail_url:e.target.value})} placeholder="https://example.com/thumb.jpg"/>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Description</label><textarea value={formData.description||""} onChange={e=>setFormData({...formData,description:e.target.value})} rows={3} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Model description..."/></div>
          <div className="grid sm:grid-cols-3 gap-4"><label className="flex flex-col gap-1"><span className="text-sm text-slate-400">Dim X (mm)</span><input type="number" value={formData.dimensions?.x||0} onChange={e=>setFormData({...formData,dimensions:{...formData.dimensions,x:parseFloat(e.target.value)}})} className="px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" step="0.1"/></label><label className="flex flex-col gap-1"><span className="text-sm text-slate-400">Dim Y (mm)</span><input type="number" value={formData.dimensions?.y||0} onChange={e=>setFormData({...formData,dimensions:{...formData.dimensions,y:parseFloat(e.target.value)}})} className="px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" step="0.1"/></label><label className="flex flex-col gap-1"><span className="text-sm text-slate-400">Dim Z (mm)</span><input type="number" value={formData.dimensions?.z||0} onChange={e=>setFormData({...formData,dimensions:{...formData.dimensions,z:parseFloat(e.target.value)}})} className="px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" step="0.1"/></label></div>
          <div className="flex items-center gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.is_published} onChange={e=>setFormData({...formData,is_published:e.target.checked})} className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"/><span className="text-sm text-slate-300">Published</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="number" value={formData.order||0} onChange={e=>setFormData({...formData,order:parseInt(e.target.value)})} className="w-20 px-3 py-2 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary text-sm" min="1"/><span className="text-sm text-slate-300">Order</span></label></div>
          <div className="flex justify-end gap-3 pt-4 border-t border-card-border"><Button type="button" variant="secondary" onClick={closeModals}>Cancel</Button><Button type="submit" loading={isSubmitting}>{editingModel?"Update":"Create"}</Button></div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deletingId} onClose={()=>setDeletingId(null)} onConfirm={confirmDelete} title="Delete CAD Model" message="Are you sure you want to delete this CAD model? This action cannot be undone." confirmText="Delete" variant="danger"/>
    </div>
  );
}