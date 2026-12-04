"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Plus, 
  Edit, 
  Trash2, 
  FileText, 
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
import { Certification } from "@/lib/types";

const mockCertifications: Certification[] = [
  {
    id: "1",
    title: "AICPE Professional AutoCAD Certification",
    issuer: "AICPE (All India Council for Professional Education)",
    date: "2024-01-15",
    expiry_date: "2027-01-15",
    credential_id: "AICPE-ACAD-2024-001234",
    verification_url: "https://verify.aicpe.org/credential/AICPE-ACAD-2024-001234",
    description: "Comprehensive certification covering 2D drafting, 3D modeling, isometric drawings, and engineering design standards using AutoCAD.",
    skills: ["AutoCAD 2D", "AutoCAD 3D", "Engineering Drawing", "Isometric Projection", "Design Standards"],
    is_published: true,
    order: 1,
    created_at: "2024-01-15T00:00:00Z",
    updated_at: "2024-01-15T00:00:00Z",
  },
  {
    id: "2",
    title: "NCC 'B' Certificate",
    issuer: "National Cadet Corps, Ministry of Defence",
    date: "2023-06-30",
    description: "Awarded after completing 3 years of NCC training including leadership camps, weapon training, map reading, and social service.",
    skills: ["Leadership", "Discipline", "Teamwork", "Map Reading", "First Aid"],
    is_published: true,
    order: 2,
    created_at: "2023-06-30T00:00:00Z",
    updated_at: "2023-06-30T00:00:00Z",
  },
];

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState<Certification[]>(mockCertifications);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<Certification>>({
    title: "",
    issuer: "",
    date: new Date().toISOString().split("T")[0],
    expiry_date: "",
    credential_id: "",
    verification_url: "",
    description: "",
    skills: [],
    is_published: true,
    order: certifications.length + 1,
  });

  const filteredCerts = certifications.filter((c) => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (editingCert) {
      setCertifications(prev => prev.map(c => 
        c.id === editingCert.id ? { ...c, ...formData, updated_at: new Date().toISOString() } : c
      ));
    } else {
      const newCert: Certification = {
        id: Date.now().toString(),
        ...formData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Certification;
      setCertifications(prev => [...prev, newCert]);
    }
    closeModals();
    setIsSubmitting(false);
  };

  const handleEdit = (cert: Certification) => {
    setEditingCert(cert);
    setFormData({
      title: cert.title,
      issuer: cert.issuer,
      date: cert.date,
      expiry_date: cert.expiry_date || "",
      credential_id: cert.credential_id || "",
      verification_url: cert.verification_url || "",
      description: cert.description,
      skills: cert.skills,
      is_published: cert.is_published,
      order: cert.order,
    });
    setIsCreateModalOpen(true);
  };

  const handleDelete = (id: string) => setDeletingId(id);
  const confirmDelete = () => { if (deletingId) { setCertifications(prev => prev.filter(c => c.id !== deletingId)); setDeletingId(null); } };
  const closeModals = () => { setIsCreateModalOpen(false); setEditingCert(null); setFormData({ title: "", issuer: "", date: new Date().toISOString().split("T")[0], expiry_date: "", credential_id: "", verification_url: "", description: "", skills: [], is_published: true, order: certifications.length + 1 }); };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2"><FileText className="h-8 w-8 text-primary" /> Certifications</h1>
          <p className="text-slate-400 mt-1">Manage your professional certifications and credentials</p>
        </div>
        <Button onClick={() => { setEditingCert(null); setIsCreateModalOpen(true); }}><Plus className="mr-2 h-4 w-4" /> Add Certification</Button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl border border-card-border overflow-hidden">
        <div className="p-4 border-b border-card-border">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-500" />
            <input type="text" placeholder="Search certifications..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-card-border rounded-lg text-foreground placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
        </div>
        <div className="divide-y divide-card-border">
          {filteredCerts.length === 0 ? (
            <div className="p-12 text-center"><FileText className="h-16 w-16 mx-auto text-slate-500 mb-4" /><h3 className="text-lg font-semibold text-foreground mb-2">No certifications found</h3><p className="text-slate-400">Add your first certification to get started.</p></div>
          ) : (
            filteredCerts.map((cert, index) => (
              <motion.div key={cert.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="p-4 hover:bg-white/5 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0"><FileText className="h-6 w-6" /></div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-foreground">{cert.title}</h3>
                        <p className="text-sm text-slate-400 mt-1">{cert.issuer} • {new Date(cert.date).toLocaleDateString()}</p>
                        <p className="text-sm text-slate-500 mt-2 line-clamp-2">{cert.description}</p>
                        <div className="flex flex-wrap gap-2 mt-2">{cert.skills.slice(0, 3).map(s => <Badge key={s} variant="outline">{s}</Badge>)}</div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <StatusBadge status={cert.is_published ? "published" : "draft"} />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      <Button variant="ghost" size="sm" onClick={() => handleEdit(cert)}><Edit className="h-4 w-4" /> Edit</Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDelete(cert.id)}><Trash2 className="h-4 w-4 text-red-400" /> Delete</Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      <Modal isOpen={isCreateModalOpen} onClose={closeModals} title={editingCert ? "Edit Certification" : "Add Certification"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Title" value={formData.title || ""} onChange={(e) => setFormData({...formData, title: e.target.value})} placeholder="Certification title" required />
          <Input label="Issuer" value={formData.issuer || ""} onChange={(e) => setFormData({...formData, issuer: e.target.value})} placeholder="Issuing organization" required />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Issue Date" type="date" value={formData.date || ""} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
            <Input label="Expiry Date" type="date" value={formData.expiry_date || ""} onChange={(e) => setFormData({...formData, expiry_date: e.target.value})} />
          </div>
          <Input label="Credential ID" value={formData.credential_id || ""} onChange={(e) => setFormData({...formData, credential_id: e.target.value})} placeholder="Optional" />
          <Input label="Verification URL" type="url" value={formData.verification_url || ""} onChange={(e) => setFormData({...formData, verification_url: e.target.value})} placeholder="https://verify.example.com/credential" />
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Description</label><textarea value={formData.description || ""} onChange={(e) => setFormData({...formData, description: e.target.value})} rows={4} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Describe the certification..." required /></div>
          <div><label className="block text-sm font-medium text-slate-300 mb-2">Skills (comma separated)</label><input value={formData.skills?.join(", ") || ""} onChange={(e) => setFormData({...formData, skills: e.target.value.split(",").map(s => s.trim()).filter(Boolean)})} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" placeholder="AutoCAD 2D, AutoCAD 3D, Engineering Drawing" /></div>
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={formData.is_published} onChange={(e) => setFormData({...formData, is_published: e.target.checked})} className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800" /><span className="text-sm text-slate-300">Published</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="number" value={formData.order || 0} onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})} className="w-20 px-3 py-2 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary text-sm" min="1" /><span className="text-sm text-slate-300">Order</span></label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-card-border">
            <Button type="button" variant="secondary" onClick={closeModals}>Cancel</Button>
            <Button type="submit" loading={isSubmitting}>{editingCert ? "Update" : "Create"}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deletingId} onClose={() => setDeletingId(null)} onConfirm={confirmDelete} title="Delete Certification" message="Are you sure you want to delete this certification? This action cannot be undone." confirmText="Delete" variant="danger" />
    </div>
  );
}