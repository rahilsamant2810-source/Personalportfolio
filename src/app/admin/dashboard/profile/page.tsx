"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Link, GitBranch, MapPin, Save, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

const initialProfile = {
  name: "Rahil Samant",
  title: "Mechanical Engineering Student | Aspiring Aeronautical Engineer",
  tagline: "Engineering My Way Into The Skies",
  bio: "I'm a Mechanical Engineering student at PCCOE, Pune with a deep passion for aerospace engineering. My journey combines academic excellence with hands-on experience in UAV design, embedded systems, and CAD modeling. I'm driven by the dream of contributing to next-generation aircraft and propulsion systems.",
  email: "rahil.samant@example.com",
  linkedin: "https://linkedin.com/in/rahil-samant",
  github: "https://github.com/rahil-samant",
  location: "Pune, Maharashtra, India",
  education: "PCCOE, Pune - Mechanical Engineering",
  field: "Aerospace Engineering",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState(initialProfile);
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1000));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary"><User className="h-8 w-8" /></div>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Profile Settings</h1>
          <p className="text-slate-400">Manage your public profile information</p>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="h-5 w-5 text-primary"/> Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Full Name" value={profile.name} onChange={e => handleChange("name", e.target.value)} required />
            <Input label="Professional Title" value={profile.title} onChange={e => handleChange("title", e.target.value)} />
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Tagline</label><textarea value={profile.tagline} onChange={e => handleChange("tagline", e.target.value)} rows={2} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" /></div>
            <div><label className="block text-sm font-medium text-slate-300 mb-2">Bio</label><textarea value={profile.bio} onChange={e => handleChange("bio", e.target.value)} rows={5} className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary" /></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary"/> Education & Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input label="Education" value={profile.education} onChange={e => handleChange("education", e.target.value)} />
            <Input label="Field of Study" value={profile.field} onChange={e => handleChange("field", e.target.value)} />
            <Input label="Location" value={profile.location} onChange={e => handleChange("location", e.target.value)} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Mail className="h-5 w-5 text-primary"/> Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              <Input label="Email" type="email" value={profile.email} onChange={e => handleChange("email", e.target.value)} required />
              <Input label="LinkedIn URL" type="url" value={profile.linkedin} onChange={e => handleChange("linkedin", e.target.value)} placeholder="https://linkedin.com/in/..." />
              <Input label="GitHub URL" type="url" value={profile.github} onChange={e => handleChange("github", e.target.value)} placeholder="https://github.com/..." />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex justify-end">
        <Button onClick={handleSave} loading={isSaving} className="w-48">
          {saved ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Saved!
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </motion.div>
    </div>
  );
}