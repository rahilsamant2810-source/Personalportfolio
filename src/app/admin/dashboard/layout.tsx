"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  LayoutDashboard, 
  User, 
  Award, 
  FileText, 
  Layers, 
  Code, 
  Plane, 
  Box, 
  Settings, 
  LogOut,
  Menu,
  X,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import { useAuth, AuthProvider } from "@/lib/hooks/useAuth";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/dashboard/profile", label: "Profile", icon: User },
  { href: "/admin/dashboard/achievements", label: "Achievements", icon: Award },
  { href: "/admin/dashboard/certifications", label: "Certifications", icon: FileText },
  { href: "/admin/dashboard/projects", label: "Projects", icon: Layers },
  { href: "/admin/dashboard/skills", label: "Skills", icon: Code },
  { href: "/admin/dashboard/aviation", label: "Aviation Interests", icon: Plane },
  { href: "/admin/dashboard/cad-models", label: "CAD Models", icon: Box },
  { href: "/admin/dashboard/settings", label: "Settings", icon: Settings },
];

function AdminDashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const { user, signOut, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (!loading && !user) {
      router.push("/admin/login");
    }
  }, [user, loading, router]);

  if (!isMounted || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-primary">
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-background flex">
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        <motion.aside
          initial={{ x: -300 }}
          animate={{ x: isSidebarOpen ? 0 : -300 }}
          exit={{ x: -300 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed left-0 top-0 h-full w-64 glass-card border-r border-card-border z-50 lg:translate-x-0"
        >
          <div className="flex flex-col h-full">
            <div className="p-6 border-b border-card-border flex items-center justify-between">
              <Link href="/admin/dashboard" className="flex items-center gap-2 text-xl font-bold text-gradient-primary">
                <Plane className="h-7 w-7 text-primary" />
                <span>Admin</span>
              </Link>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-foreground hover:bg-white/5 transition-colors"
                aria-label="Close sidebar"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-1 overflow-y-auto" aria-label="Admin navigation">
              {navItems.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all",
                      isActive
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "text-slate-400 hover:text-foreground hover:bg-white/5"
                    )}
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <item.icon className="h-5 w-5 flex-shrink-0" />
                    {item.label}
                    {isActive && <ChevronRight className="h-4 w-4 ml-auto text-primary" />}
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-card-border">
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Sign Out
              </button>
            </div>
          </div>
        </motion.aside>
      </AnimatePresence>

      <div className="flex-1 flex flex-col lg:pl-64">
        <header className="sticky top-0 z-30 glass-card border-b border-card-border backdrop-blur-md">
          <div className="flex items-center justify-between h-16 px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-foreground hover:bg-white/5 transition-colors"
                aria-label="Open sidebar"
              >
                <Menu className="h-6 w-6" />
              </button>
              <h1 className="text-xl font-bold text-foreground hidden sm:block">
                {navItems.find(item => pathname === item.href || (item.href !== "/admin/dashboard" && pathname.startsWith(item.href)))?.label || "Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400 hidden md:block">
                {user.email}
              </span>
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                {user.email?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AdminDashboardLayoutContent children={children} />
    </AuthProvider>
  );
}