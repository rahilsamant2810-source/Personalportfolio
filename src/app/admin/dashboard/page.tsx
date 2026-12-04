"use client";

import { motion } from "framer-motion";
import { 
  Award, 
  FileText, 
  Layers, 
  Code, 
  Plane, 
  Box, 
  Users, 
  TrendingUp,
  Plus,
  ExternalLink
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const stats = [
  { label: "Achievements", count: 3, icon: Award, color: "from-amber-500 to-orange-500", href: "/admin/dashboard/achievements" },
  { label: "Certifications", count: 2, icon: FileText, color: "from-blue-500 to-cyan-500", href: "/admin/dashboard/certifications" },
  { label: "Projects", count: 3, icon: Layers, color: "from-violet-500 to-purple-500", href: "/admin/dashboard/projects" },
  { label: "Skills", count: 15, icon: Code, color: "from-emerald-500 to-teal-500", href: "/admin/dashboard/skills" },
  { label: "Aviation Interests", count: 6, icon: Plane, color: "from-red-500 to-pink-500", href: "/admin/dashboard/aviation" },
  { label: "CAD Models", count: 5, icon: Box, color: "from-slate-500 to-gray-500", href: "/admin/dashboard/cad-models" },
];

const quickActions = [
  { label: "Add Achievement", href: "/admin/dashboard/achievements/new", icon: Award, color: "from-amber-500 to-orange-500" },
  { label: "Add Certification", href: "/admin/dashboard/certifications/new", icon: FileText, color: "from-blue-500 to-cyan-500" },
  { label: "Add Project", href: "/admin/dashboard/projects/new", icon: Layers, color: "from-violet-500 to-purple-500" },
  { label: "Add Skill", href: "/admin/dashboard/skills/new", icon: Code, color: "from-emerald-500 to-teal-500" },
  { label: "Add Aviation Interest", href: "/admin/dashboard/aviation/new", icon: Plane, color: "from-red-500 to-pink-500" },
  { label: "Upload CAD Model", href: "/admin/dashboard/cad-models/new", icon: Box, color: "from-slate-500 to-gray-500" },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-slate-400 mt-1">Manage your portfolio content and track performance</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/admin/dashboard/profile">
              <Plus className="mr-2 h-4 w-4" />
              Edit Profile
            </Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              View Portfolio
            </Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link href={stat.href}>
              <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400 mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground">{stat.count}</p>
                    </div>
                    <div className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center text-white",
                      `bg-gradient-to-br ${stat.color}`
                    )}>
                      <stat.icon className="h-7 w-7" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid md:grid-cols-2 gap-8"
      >
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Quick Actions</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={action.href}>
                  <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer group">
                    <CardContent className="p-5">
                      <div className="flex items-start gap-4">
                        <div className={cn(
                          "w-12 h-12 rounded-xl flex items-center justify-center text-white flex-shrink-0",
                          `bg-gradient-to-br ${action.color}`
                        )}>
                          <action.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="font-medium text-foreground group-hover:text-primary transition-colors">{action.label}</p>
                          <p className="text-sm text-slate-400 mt-1">Create new entry</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Recent Activity</h2>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/admin/dashboard/activity">View All</Link>
            </Button>
          </div>
          <Card>
            <CardContent className="p-0">
              <div className="space-y-0">
                {[
                  { action: "Updated", item: "Profile Information", time: "2 hours ago", icon: User },
                  { action: "Published", item: "Agricultural UAV Project", time: "1 day ago", icon: Layers },
                  { action: "Added", item: "AutoCAD Certification", time: "3 days ago", icon: FileText },
                  { action: "Uploaded", item: "Compressor Blade CAD Model", time: "1 week ago", icon: Box },
                  { action: "Created", item: "Transonic Aerodynamics Interest", time: "2 weeks ago", icon: Plane },
                ].map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-4 px-6 py-4 border-b border-card-border last:border-0 hover:bg-white/5 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <activity.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        <span className="text-primary font-semibold">{activity.action}</span> {activity.item}
                      </p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-xl font-bold text-foreground mb-6">Content Overview</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Public Content", count: "19", description: "Items visible on portfolio", icon: Users, color: "from-green-500 to-emerald-500" },
            { title: "Draft Content", count: "0", description: "Items not yet published", icon: FileText, color: "from-amber-500 to-orange-500" },
            { title: "Total Items", count: "19", description: "All content entries", icon: TrendingUp, color: "from-blue-500 to-cyan-500" },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-400 mb-2">{item.title}</p>
                      <p className="text-4xl font-bold text-foreground mb-2">{item.count}</p>
                      <p className="text-sm text-slate-500">{item.description}</p>
                    </div>
                    <div className={cn(
                      "w-14 h-14 rounded-xl flex items-center justify-center text-white",
                      `bg-gradient-to-br ${item.color}`
                    )}>
                      <item.icon className="h-7 w-7" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

import { User } from "lucide-react";