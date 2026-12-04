"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Layers, Search, Filter, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Card, CardContent } from "@/components/ui/Card";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { getCategoryLabel, getCategoryColor } from "@/lib/utils";
import { Project } from "@/lib/types";

const mockProjects: Project[] = [
  {
    id: "1",
    title: "Agricultural UAV - Crop Monitoring Drone",
    description: "Designed and built a fixed-wing UAV for precision agriculture with multispectral imaging capability for crop health monitoring.",
    category: "uav",
    technologies: ["Arduino", "ESP32", "Carbon Fiber", "Multispectral Camera", "Pixhawk", "Mission Planner", "AutoCAD", "CFD Analysis"],
    images: ["/projects/uav-main.jpg"],
    github_url: "https://github.com/rahil-samant/agri-uav",
    cad_models: [],
    status: "completed",
    featured: true,
    start_date: "2023-08-01",
    end_date: "2024-02-15",
    is_published: true,
    order: 1,
    created_at: "2023-08-01T00:00:00Z",
    updated_at: "2024-02-15T00:00:00Z",
  },
  {
    id: "2",
    title: "ESP32-Based Flight Controller",
    description: "Custom flight controller for multirotor UAVs using ESP32 with integrated IMU, barometer, and GPS for autonomous flight.",
    category: "embedded",
    technologies: ["ESP32-S3", "MPU6050", "BMP388", "UBLOX GPS", "KiCad", "Betaflight", "C++", "FreeRTOS"],
    images: ["/projects/fc-board.jpg"],
    github_url: "https://github.com/rahil-samant/esp32-flight-controller",
    cad_models: [],
    status: "completed",
    featured: true,
    start_date: "2023-11-01",
    end_date: "2024-03-20",
    is_published: true,
    order: 2,
    created_at: "2023-11-01T00:00:00Z",
    updated_at: "2024-03-20T00:00:00Z",
  },
  {
    id: "3",
    title: "Jet Engine Compressor Blade Design",
    description: "3D CAD design and CFD analysis of axial compressor blade for turbojet engine using ANSYS Fluent.",
    category: "mechanical",
    technologies: ["AutoCAD", "SolidWorks", "ANSYS Fluent", "CFD", "Thermodynamics", "Turbomachinery"],
    images: ["/projects/compressor-blade.jpg"],
    cad_models: [],
    status: "completed",
    featured: false,
    start_date: "2024-01-15",
    end_date: "2024-04-30",
    is_published: true,
    order: 3,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-04-30T00:00:00Z",
  },
];

const categories = ["uav", "embedded", "mechanical", "cad", "electronics", "other"];
const statuses = ["completed", "in-progress", "planned"];

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    description: "",
    category: "uav",
    technologies: [],
    images: [],
    github_url: "",
    live_url: "",
    video_url: "",
    status: "completed",
    featured: false,
    start_date: new Date().toISOString().split("T")[0],
    end_date: "",
    is_published: true,
    order: projects.length + 1,
  });

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (editingProject) {
      setProjects(prev => prev.map(p => 
        p.id === editingProject.id ? { ...p, ...formData, updated_at: new Date().toISOString() } : p
      ));
    } else {
      const newProject: Project = {
        id: Date.now().toString(),
        ...formData,
        cad_models: [],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Project;
      setProjects(prev => [...prev, newProject]);
    }
    closeModals();
    setIsSubmitting(false);
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      category: project.category,
      technologies: project.technologies,
      images: project.images,
      github_url: project.github_url,
      live_url: project.live_url,
      video_url: project.video_url,
      status: project.status,
      featured: project.featured,
      start_date: project.start_date,
      end_date: project.end_date || "",
      is_published: project.is_published,
      order: project.order,
    });
    setIsCreateModalOpen(true);
  };

  const handleDelete = (id: string) => setDeletingId(id);
  const confirmDelete = () => { if (deletingId) { setProjects(prev => prev.filter(p => p.id !== deletingId)); setDeletingId(null); } };
  const closeModals = () => { setIsCreateModalOpen(false); setEditingProject(null); setFormData({ title: "", description: "", category: "uav", technologies: [], images: [], github_url: "", live_url: "", video_url: "", status: "completed", featured: false, start_date: new Date().toISOString().split("T")[0], end_date: "", is_published: true, order: projects.length + 1 }); };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2"><Layers className="h-8 w-8 text-primary" /> Projects</h1>
          <p className="text-slate-400 mt-1">Manage your engineering projects and portfolio pieces</p>
        </div>
        <Button onClick={() => { setEditingProject(null); setIsCreateModalOpen(true); }}><Plus className="mr-2 h-4 w-4" /> Add Project</Button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl border border-card-border overflow-hidden">
        <div className="p-4 border-b border-card-border flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" /><input type="text" placeholder="Search projects..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-card-border rounded-lg text-foreground placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary" /></div>
          <div className="relative"><Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" /><select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="pl-10 pr-10 py-2 bg-background border border-card-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none"><option value="all">All Categories</option>{categories.map(cat => <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>)}</select><ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 pointer-events-none" /></div>
        </div>
        <div className="divide-y divide-card-border">
          {filteredProjects.length === 0 ? (
            <div className="p-12 text-center"><Layers className="h-16 w-16 mx-auto text-slate-500 mb-4" /><h3 className="text-lg font-semibold text-foreground mb-2">No projects found</h3><p className="text-slate-400">Add your first project to get started.</p></div>
          ) : (
            filteredProjects.map((project, index) => (
              <motion.div key={project.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", getCategoryColor(project.category).replace("text-", "bg-").replace("border-", "border-"))}><Layers className="h-6 w-6" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1"><h3 className="font-semibold text-foreground">{project.title}</h3><StatusBadge status={project.is_published ? "published" : "draft"} /></div>
                        <p className="text-sm text-slate-400 mb-2">{getCategoryLabel(project.category)} • {project.status.replace("-", " ")}</p>
                        <p className="text-sm text-slate-500 line-clamp-2">{project.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">{project.technologies.slice(0, 4).map(t => <Badge key={t} variant="outline">{t}</Badge>)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(project)}><Edit className="h-4 w-4" /> Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(project.id)}><Trash2 className="h-4 w-4 text-red-400" /> Delete</Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <Modal isOpen={isCreateModalOpen} onClose={closeModals} title={editingProject ? "Edit Project" : "Add Project"} size="xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={formData.title || ""} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Project title" required />
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Description</label><textarea value={formData.description || ""} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={3} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Project description..." required /></div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Category</label><select value={formData.category || "uav"} onChange={(e) => setFormData({...formData, category: e.target.value as any})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary">{categories.map(c => <option key={c} value={c}>{getCategoryLabel(c)}</option>)}</select></div>
            <Input label="Status" type="text" value={formData.status || "completed"} onChange={(e) => setFormData({...formData, status: e.target.value as any})} />
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Featured</label><label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.featured} onChange={(e) => setFormData({...formData, featured: e.target.checked})} className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800" /><span className="text-sm text-slate-300">Mark as featured</span></label></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Start Date" type="date" value={formData.start_date || ""} onChange={(e) => setFormData({...formData, start_date: e.target.value})} required />
            <Input label="End Date" type="date" value={formData.end_date || ""} onChange={(e) => setFormData({...formData, end_date: e.target.value})} />
          </div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Technologies (comma separated)</label><input value={formData.technologies?.join(", ") || ""} onChange={(e) => setFormData({...formData, technologies: e.target.value.split(",").map(s => s.trim()).filter(Boolean)})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Arduino, ESP32, AutoCAD, CFD" /></div>
          <div className="grid sm:grid-cols-3 gap-4">
            <Input label="GitHub URL" type="url" value={formData.github_url || ""} onChange={(e) => setFormData({...formData, github_url: e.target.value})} placeholder="https://github.com/..." />
            <Input label="Live Demo URL" type="url" value={formData.live_url || ""} onChange={(e) => setFormData({...formData, live_url: e.target.value})} placeholder="https://demo.example.com" />
            <Input label="Video URL" type="url" value={formData.video_url || ""} onChange={(e) => setFormData({...formData, video_url: e.target.value})} placeholder="https://youtube.com/..." />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.is_published} onChange={(e) => setFormData({...formData, is_published: e.target.checked})} className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800" /><span className="text-sm text-slate-300">Published</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="number" value={formData.order || 0} onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})} className="w-20 px-3 py-2 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary text-sm" min="1" /><span className="text-sm text-slate-300">Order</span></label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-card-border">
            <Button type="button" variant="secondary" onClick={closeModals}>Cancel</Button>
            <Button type="submit" loading={isSubmitting}>{editingProject ? "Update" : "Create"}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deletingId} onClose={() => setDeletingId(null)} onConfirm={confirmDelete} title="Delete Project" message="Are you sure you want to delete this project? This action cannot be undone." confirmText="Delete" variant="danger" />
    </div>
  );
}