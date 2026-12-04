"use client";

import { HTMLAttributes, forwardRef } from "react";
import { cn, getCategoryColor } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "category" | "outline" | "glow";
  category?: string;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", category, children, ...props }, ref) => {
    const variants = {
      default: "bg-primary/20 text-primary border border-primary/30",
      category: category ? getCategoryColor(category) : "bg-slate-500/20 text-slate-400 border-slate-500/30",
      outline: "bg-transparent text-foreground border border-card-border",
      glow: "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_rgba(14,165,233,0.3)]",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-all duration-300",
          variants[variant],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export const StatusBadge = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { status: "published" | "draft" | "archived" }>(
  ({ className, status, children, ...props }, ref) => {
    const statusStyles = {
      published: "bg-green-500/20 text-green-400 border-green-500/30",
      draft: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      archived: "bg-slate-500/20 text-slate-400 border-slate-500/30",
    };

    const statusLabels = {
      published: "Published",
      draft: "Draft",
      archived: "Archived",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
          statusStyles[status],
          className
        )}
        {...props}
      >
        {children || statusLabels[status]}
      </span>
    );
  }
);

StatusBadge.displayName = "StatusBadge";