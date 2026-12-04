"use client";

import { Plane, GitBranch, Link2, Mail, MapPin, Heart, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface FooterProps {
  name: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export function Footer({ name, email, linkedin, github, location }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-card-border" role="contentinfo">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full bg-primary/5 blur-3xl" />
      
      <div className="relative z-10 section-container py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="#" className="flex items-center gap-2 text-xl font-bold text-gradient-primary mb-4">
              <Plane className="h-6 w-6 text-primary" />
              <span>{name}</span>
            </Link>
            <p className="text-slate-400 max-w-md mb-6 leading-relaxed">
              Mechanical Engineering student at PCCOE, Pune aspiring to become an Aeronautical/Aerospace Engineer. 
              Passionate about UAV design, propulsion systems, and advancing aerospace technology.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                {email}
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
              >
                <Link2 className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-primary transition-colors"
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
              <span className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="h-4 w-4" />
                {location}
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { href: "#about", label: "About Me" },
                  { href: "#achievements", label: "Achievements" },
                  { href: "#certifications", label: "Certifications" },
                  { href: "#projects", label: "Projects" },
                  { href: "#skills", label: "Skills" },
                  { href: "#aviation-interests", label: "Aviation Interests" },
                  { href: "#cad-lab", label: "CAD Laboratory" },
                  { href: "#contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Engineering Focus</h4>
            <ul className="space-y-3">
              {[
                "Aircraft Design",
                "Propulsion Systems",
                "Aerodynamics & CFD",
                "UAV/Drone Engineering",
                "Structural Analysis",
                "Embedded Systems",
                "CAD & 3D Modeling",
                "Control Systems",
              ].map((focus) => (
                <li key={focus}>
                  <span className="text-sm text-slate-400 hover:text-primary transition-colors cursor-default">
                    {focus}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-card-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              © {currentYear} {name}. All rights reserved.
            </p>
            
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <Heart className="h-4 w-4 text-red-500" />
                Built with Next.js & Three.js
              </span>
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <Zap className="h-4 w-4 text-amber-500" />
                Deployed on Vercel
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}