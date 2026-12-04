"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Plane, Search, Filter, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { getCategoryLabel, getCategoryColor } from "@/lib/utils";
import { AviationInterest } from "@/lib/types";

const mockInterests: AviationInterest[] = [
  { id: "1", title: "Boeing 787 Dreamliner", description: "Advanced composite airframe, efficient GEnx/Trent 1000 engines", category: "aircraft", tags: ["Composite Materials", "Bleedless Systems"], external_url: "https://www.boeing.com/commercial/787/", is_published: true, order: 1, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "2", title: "Rolls-Royce Trent XWB", description: "World's most efficient large aero engine powering the Airbus A350", category: "propulsion", tags: ["High Bypass Ratio", "Advanced Materials"], external_url: "https://www.rolls-royce.com/products-and-services/civil-aerospace/trent-xwb.aspx", is_published: true, order: 2, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "3", title: "Transonic Aerodynamics", description: "Study of airflow at transonic speeds including shock wave formation", category: "aerodynamics", tags: ["Shock Waves", "Supercritical Airfoils"], is_published: true, order: 3, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
  { id: "4", title: "Autonomous UAV Systems", description: "Integration of computer vision, sensor fusion, and path planning", category: "drones", tags: ["Computer Vision", "SLAM"], is_published: true, order: 4, created_at: "2024-01-01T00:00:00Z", updated_at: "2024-01-01T00:00:00Z" },
];

const categories = ["aircraft", "propulsion", "aerodynamics", "avionics", "drones", "space", "companies"];

export default function AviationPage() {
  const [interests, setInterests] = useState<AviationInterest[]>(mockInterests);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingInterest, setEditingInterest] = useState<AviationInterest | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<AviationInterest>>({
    title: "", description: "", category: "aircraft", tags: [], external_url: "", image_url: "", is_published: true, order: interests.length + 1,
  });

  const filtered = interests.filter((i) => {
    const ms = i.title.toLowerCase().includes(searchQuery.toLowerCase()) || i.description.toLowerCase().includes(searchQuery.toLowerCase());
    const mc = categoryFilter === "all" || i.category === categoryFilter;
    return ms && mc;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setIsSubmitting(true);
    await new Promise(r => setTimeout(r, 500));
    if (editingInterest) setInterests(p => p.map(i => i.id === editingInterest.id ? {...i, ...formData, updated_at: new Date().toISOString()} : i));
    else setInterests(p => [...p, {id: Date.now().toString(), ...formData, created_at: new Date().toISOString(), updated_at: new Date().toISOString()} as AviationInterest]);
    closeModals(); setIsSubmitting(false);
  };

  const handleEdit = (i: AviationInterest) => { setEditingInterest(i); setFormData({title: i.title, description: i.description, category: i.category, tags: i.tags, external_url: i.external_url, image_url: i.image_url, is_published: i.is_published, order: i.order}); setIsCreateModalOpen(true); };
  const handleDelete = (id: string) => setDeletingId(id);
  const confirmDelete = () => { if (deletingId) { setInterests(p => p.filter(i => i.id !== deletingId)); setDeletingId(null); } };
  const closeModals = () => { setIsCreateModalOpen(false); setEditingInterest(null); setFormData({title: "", description: "", category: "aircraft", tags: [], external_url: "", image_url: "", is_published: true, order: interests.length + 1}); };

  return (
    <div className="space-y-6">
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-foreground flex items-center gap-2"><Plane className="h-8 w-8 text-primary"/> Aviation Interests</h1><p className="text-slate-400 mt-1">Manage your aerospace passion areas and interests</p></div>
        <Button onClick={()=>{setEditingInterest(null);setIsCreateModalOpen(true);}}><Plus className="mr-2 h-4 w-4"/> Add Interest</Button>
      </motion.div>

      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.1}} className="glass-card rounded-xl border border-card-border overflow-hidden">
        <div className="p-4 border-b border-card-border flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500"/><input type="text" placeholder="Search interests..." value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-card-border rounded-lg text-foreground placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"/></div>
          <div className="relative"><Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500"/><select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} className="pl-10 pr-10 py-2 bg-background border border-card-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none"><option value="all">All Categories</option>{categories.map(c=> <option key={c} value={c}>{getCategoryLabel(c)}</option>)}</select><ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 pointer-events-none"/></div>
        </div>
        <div className="divide-y divide-card-border">
          {filtered.length===0? (<div className="p-12 text-center"><Plane className="h-16 w-16 mx-auto text-slate-500 mb-4"/><h3 className="text-lg font-semibold text-foreground mb-2">No interests found</h3><p className="text-slate-400">Add your first aviation interest.</p></div>) : (
            filtered.map((i,idx)=>(<motion.div key={i.id} initial={{opacity:0,x:-20}} animate={{opacity:1,x:0}} transition={{delay:idx*0.05}} className="p-4 hover:bg-white/5 transition-colors">
              <div className="flex items-start gap-4">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", getCategoryColor(i.category).replace("text-","bg-").replace("border-","border-"))}><Plane className="h-6 w-6"/></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div><h3 className="font-semibold text-foreground">{i.title}</h3><p className="text-sm text-slate-400">{getCategoryLabel(i.category)}</p><p className="text-sm text-slate-500 mt-1 line-clamp-2">{i.description}</p><div className="flex flex-wrap gap-1 mt-2">{i.tags.slice(0,3).map(t=><Badge key={t} variant="outline">{t}</Badge>)}</div></div>
                    <div className="flex items-center gap-2 flex-shrink-0"><StatusBadge status={i.is_published?"published":"draft"}/></div>
                  </div>
                  <div className="flex items-center gap-2 mt-3"><Button variant="ghost" size="sm" onClick={()=>handleEdit(i)}><Edit className="h-4 w-4"/> Edit</Button><Button variant="ghost" size="sm" onClick={()=>handleDelete(i.id)}><Trash2 className="h-4 w-4 text-red-400"/> Delete</Button></div>
                </div>
              </div>
            </motion.div>))
          )}
        </div>
      </motion.div>

      <Modal isOpen={isCreateModalOpen} onClose={closeModals} title={editingInterest?"Edit Interest":"Add Interest"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={formData.title||""} onChange={e=>setFormData({...formData,title:e.target.value})} placeholder="e.g., Boeing 787 Dreamliner" required/>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><select value={formData.category||"aircraft"} onChange={e=>setFormData({...formData,category:e.target.value as any})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary">{categories.map(c=><option key={c} value={c}>{getCategoryLabel(c)}</option>)}</select></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Description</label><textarea value={formData.description||""} onChange={e=>setFormData({...formData,description:e.target.value})} rows={3} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Describe your interest..." required/></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Tags (comma separated)</label><input value={formData.tags?.join(", ")||""} onChange={e=>setFormData({...formData,tags:e.target.value.split(",").map(s=>s.trim()).filter(Boolean)})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Composite Materials, Bleedless Systems"/></div>
          <Input label="External URL" type="url" value={formData.external_url||""} onChange={e=>setFormData({...formData,external_url:e.target.value})} placeholder="https://example.com"/>
          <Input label="Image URL" type="url" value={formData.image_url||""} onChange={e=>setFormData({...formData,image_url:e.target.value})} placeholder="https://example.com/image.jpg"/>
          <div className="flex items-center gap-4"><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.is_published} onChange={e=>setFormData({...formData,is_published:e.target.checked})} className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"/><span className="text-sm text-slate-300">Published</span></label><label className="flex items-center gap-2 cursor-pointer"><input type="number" value={formData.order||0} onChange={e=>setFormData({...formData,order:parseInt(e.target.value)})} className="w-20 px-3 py-2 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary text-sm" min="1"/><span className="text-sm text-slate-300">Order</span></label></div>
          <div className="flex justify-end gap-3 pt-4 border-t border-card-border"><Button type="button" variant="secondary" onClick={closeModals}>Cancel</Button><Button type="submit" loading={isSubmitting}>{editingInterest?"Update":"Create"}</Button></div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deletingId} onClose={()=>setDeletingId(null)} onConfirm={confirmDelete} title="Delete Interest" message="Are you sure you want to delete this aviation interest? This action cannot be undone." confirmText="Delete" variant="danger"/>
    </div>
  );
}