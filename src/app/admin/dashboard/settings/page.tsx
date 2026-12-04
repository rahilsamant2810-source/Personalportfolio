"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Settings, Shield, Palette, Database, Bell, Key, Trash2, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"general" | "appearance" | "security" | "data">("general");
  const [saved, setSaved] = useState(false);

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "security", label: "Security", icon: Shield },
    { id: "data", label: "Data Management", icon: Database },
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2"><Settings className="h-8 w-8 text-primary" /> Settings</h1>
        <p className="text-slate-400 mt-1">Configure your portfolio and admin preferences</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card rounded-xl border border-card-border overflow-hidden">
        <div className="border-b border-card-border">
          <nav className="flex overflow-x-auto" aria-label="Settings tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-6 py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-slate-400 hover:text-foreground hover:bg-white/5"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === "general" && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Settings className="h-5 w-5 text-primary"/> Site Configuration</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Input label="Site Name" value="Rahil Samant | Aerospace Engineering Portfolio" onChange={() => {}} />
                  <Input label="Site URL" value="https://rahil-samant.vercel.app" onChange={() => {}} />
                  <div><label className="block text-sm font-medium text-slate-300 mb-2">Default Language</label><select className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary"><option>English</option><option>Hindi</option><option>Marathi</option></select></div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"/><span className="text-sm text-slate-300">Enable Analytics</span></label>
                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded border-slate-600 text-primary focus:ring-primary bg-slate-800"/><span className="text-sm text-slate-300">Maintenance Mode</span></label>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5 text-primary"/> Notifications</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between"><div><p className="font-medium text-foreground">Email Notifications</p><p className="text-sm text-slate-400">Receive email updates about your portfolio</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked className="sr-only peer"/><div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div></label></div>
                  <div className="flex items-center justify-between"><div><p className="font-medium text-foreground">New Content Alerts</p><p className="text-sm text-slate-400">Get notified when content is published</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" className="sr-only peer"/><div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div></label></div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5 text-primary"/> Theme Customization</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div><label className="block text-sm font-medium text-slate-300 mb-2">Primary Color</label><input type="color" value="#0ea5e9" className="w-12 h-12 rounded-lg border border-card-border cursor-pointer"/></div>
                  <div><label className="block text-sm font-medium text-slate-300 mb-2">Accent Color</label><input type="color" value="#64748b" className="w-12 h-12 rounded-lg border border-card-border cursor-pointer"/></div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div><label className="block text-sm font-medium text-slate-300 mb-2">Font Family</label><select className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary"><option>Geist (Default)</option><option>Inter</option><option>Roboto</option><option>Space Grotesk</option></select></div>
                    <div><label className="block text-sm font-medium text-slate-300 mb-2">Border Radius</label><select className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary"><option>Rounded (Default)</option><option>Sharp</option><option>Extra Rounded</option></select></div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Palette className="h-5 w-5 textprimary"/> Animation Preferences</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between"><div><p className="font-medium text-foreground">Enable Animations</p><p className="text-sm text-slate-400">Smooth transitions and micro-interactions</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked className="sr-only peer"/><div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div></label></div>
                  <div className="flex items-center justify-between"><div><p className="font-medium text-foreground">Reduced Motion</p><p className="text-sm text-slate-400">Respect user's prefers-reduced-motion setting</p></div><label className="relative inline-flex items-center cursor-pointer"><input type="checkbox" defaultChecked className="sr-only peer"/><div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div></label></div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "security" && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Key className="h-5 w-5 text-primary"/> Change Password</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <Input label="Current Password" type="password" placeholder="Enter current password" />
                  <Input label="New Password" type="password" placeholder="Enter new password" />
                  <Input label="Confirm New Password" type="password" placeholder="Confirm new password" />
                  <p className="text-sm text-slate-400">Password must be at least 8 characters with uppercase, lowercase, number, and special character.</p>
                  <Button><Key className="mr-2 h-4 w-4"/> Update Password</Button>
                </CardContent>
              </Card>

              <Card className="border-red-500/20">
                <CardHeader><CardTitle className="flex items-center gap-2 text-red-400"><Shield className="h-5 w-5"/> Danger Zone</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-red-500/10 rounded-lg border border-red-500/20">
                    <div><p className="font-medium text-red-400">Delete Account</p><p className="text-sm text-slate-400">Permanently delete your account and all data. This action cannot be undone.</p></div>
                    <Button variant="ghost" size="sm" className="text-red-400 hover:bg-red-500/10">Delete Account</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "data" && (
            <div className="space-y-6">
              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Database className="h-5 w-5 text-primary"/> Export Data</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-400">Download a copy of all your portfolio data in JSON format.</p>
                  <div className="flex flex-wrap gap-4">
                    <Button><Database className="mr-2 h-4 w-4"/> Export All Data</Button>
                    <Button variant="secondary"><Database className="mr-2 h-4 w-4"/> Export Profile Only</Button>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle className="flex items-center gap-2"><Database className="h-5 w-5 text-primary"/> Import Data</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-400">Import portfolio data from a previously exported JSON file.</p>
                  <Input label="Import File" type="file" accept=".json" />
                  <Button variant="secondary"><Database className="mr-2 h-4 w-4"/> Import Data</Button>
                </CardContent>
              </Card>

              <Card className="border-red-500/20">
                <CardHeader><CardTitle className="flex items-center gap-2 text-red-400"><Trash2 className="h-5 w-5"/> Clear All Data</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-400">Permanently delete all portfolio content. This action cannot be undone.</p>
                  <Button variant="ghost" className="text-red-400 hover:bg-red-500/10"><Trash2 className="mr-2 h-4 w-4"/> Clear All Content</Button>
                </CardContent>
              </Card>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end pt-6 border-t border-card-border"
          >
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              {saved ? "Saved!" : "Save Settings"}
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}