"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Award,
  Search,
  Filter,
  ChevronDown
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, StatusBadge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Modal, ConfirmDialog } from "@/components/ui/Modal";
import { getCategoryLabel, getCategoryColor } from "@/lib/utils";
import { Achievement } from "@/lib/types";

const mockAchievements: Achievement[] = [
  {
    id: "1",
    title: "AICPE Professional AutoCAD Certification",
    description: "Certified professional in AutoCAD for 2D drafting and 3D modeling with comprehensive knowledge of design principles and engineering standards.",
    organization: "AICPE",
    date: "2024-01-15",
    icon: "award",
    category: "certification",
    is_published: true,
    order: 1,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "2",
    title: "NCC Cadet - Senior Division",
    description: "Completed 3 years of National Cadet Corps training with 'B' Certificate. Developed leadership, discipline, and teamwork skills through various camps and social service activities.",
    organization: "NCC India",
    date: "2023-06-30",
    icon: "users",
    category: "leadership",
    is_published: true,
    order: 2,
    created_at: "2023-06-30T00:00:00Z",
    updated_at: "2023-06-30T00:00:00Z",
  },
  {
    id: "3",
    title: "University Rank Holder",
    description: "Secured top 5% rank in Mechanical Engineering program at PCCOE with consistent academic performance across all semesters.",
    organization: "PCCOE, Pune",
    date: "2024-05-01",
    icon: "graduation",
    category: "academic",
    is_published: true,
    order: 3,
    created_at: "2024-05-01T00:00:00Z",
    updated_at: "2024-05-01T00:00:00Z",
  },
];

export default function AchievementsPage() {
  const [achievements, setAchievements] = useState<Achievement[]>(mockAchievements);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Achievement>>({
    title: "",
    description: "",
    organization: "",
    date: new Date().toISOString().split("T")[0],
    icon: "award",
    category: "certification",
    is_published: true,
    order: achievements.length + 1,
  });

  const categories = ["certification", "leadership", "academic", "extracurricular"];

  const filteredAchievements = achievements.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.organization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || a.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (editingAchievement) {
      setAchievements(prev => prev.map(a => 
        a.id === editingAchievement.id ? { ...a, ...formData, updated_at: new Date().toISOString() } : a
      ));
    } else {
      const newAchievement: Achievement = {
        id: Date.now().toString(),
        ...formData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Achievement;
      setAchievements(prev => [...prev, newAchievement]);
    }
    
    closeModals();
    setIsSubmitting(false);
  };

  const handleEdit = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    setFormData({
      title: achievement.title,
      description: achievement.description,
      organization: achievement.organization,
      date: achievement.date,
      icon: achievement.icon,
      category: achievement.category,
      is_published: achievement.is_published,
      order: achievement.order,
    });
    setIsCreateModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
  };

  const confirmDelete = () => {
    if (deletingId) {
      setAchievements(prev => prev.filter(a => a.id !== deletingId));
      setDeletingId(null);
    }
  };

  const closeModals = () => {
    setIsCreateModalOpen(false);
    setEditingAchievement(null);
    setFormData({
      title: "",
      description: "",
      organization: "",
      date: new Date().toISOString().split("T")[0],
      icon: "award",
      category: "certification",
      is_published: true,
      order: achievements.length + 1,
    });
  };

  const icons = ["award", "users", "graduation", "star", "target", "zap"];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Award className="h-8 w-8 text-primary" />
            Achievements
          </h1>
          <p className="text-slate-400 mt-1">Manage your achievements, certifications, and honors</p>
        </div>
        <Button onClick={() => { setEditingAchievement(null); setIsCreateModalOpen(true); }}>
          <Plus className="mr-2 h-4 w-4" />
          Add Achievement
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-xl border border-card-border overflow-hidden"
      >
        <div className="p-4 border-b border-card-border flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search achievements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-card-border rounded-lg text-foreground placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="pl-10 pr-10 py-2 bg-background border border-card-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500 pointer-events-none" />
          </div>
        </div>

        <div className="divide-y divide-card-border">
          {filteredAchievements.length === 0 ? (
            <div className="p-12 text-center">
              <Award className="h-16 w-16 mx-auto text-slate-500 mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {searchQuery || categoryFilter !== "all" ? "No matching achievements" : "No achievements yet"}
              </h3>
              <p className="text-slate-400">
                {searchQuery || categoryFilter !== "all" 
                  ? "Try adjusting your search or filter criteria"
                  : "Click 'Add Achievement' to create your first entry"}
              </p>
            </div>
          ) : (
            filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                    "bg-primary/10 text-primary border border-primary/20"
                  )}>
                    <Award className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{achievement.title}</h3>
                        <p className="text-sm text-slate-400 mt-1">{achievement.organization} • {new Date(achievement.date).toLocaleDateString()}</p>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-2">{achievement.description}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={achievement.is_published ? "published" : "draft"} />
                        <span className={cn("px-2 py-1 rounded-full text-xs font-medium", getCategoryColor(achievement.category))}>
                          {getCategoryLabel(achievement.category)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(achievement)}>
                        <Edit className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(achievement.id)}>
                        <Trash2 className="h-4 w-4 text-red-400" />
                        Delete
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                        Preview
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <Modal
        isOpen={isCreateModalOpen}
        onClose={closeModals}
        title={editingAchievement ? "Edit Achievement" : "Add Achievement"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            value={formData.title || ""}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="Enter achievement title"
            required
          />
          <Input
            label="Organization"
            value={formData.organization || ""}
            onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
            placeholder="Organization name"
            required
          />
          <Input
            label="Date"
            type="date"
            value={formData.date || ""}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <select
              value={formData.category || "certification"}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {categories.map(cat => (
                <option key={cat} value={cat}>{getCategoryLabel(cat)}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Describe the achievement..."
              required
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"
              />
              <span className="text-sm text-slate-300">Published (visible on portfolio)</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="number"
                value={formData.order || 0}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                className="w-20 px-3 py-2 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                min="1"
              />
              <span className="text-sm text-slate-300">Display Order</span>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-card-border">
            <Button type="button" variant="secondary" onClick={closeModals}>
              Cancel
            </Button>
            <Button type="submit" loading={isSubmitting}>
              {editingAchievement ? "Update" : "Create"}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deletingId}
        onClose={() => setDeletingId(null)}
        onConfirm={confirmDelete}
        title="Delete Achievement"
        message="Are you sure you want to delete this achievement? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />
    </div>
  );
}