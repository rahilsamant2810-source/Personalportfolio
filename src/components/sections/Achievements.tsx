"use client";

import { motion } from "framer-motion";
import { Award, Medal, Trophy, Star, Shield, Zap, Users, GraduationCap } from "lucide-react";
import { cn, getCategoryColor, getCategoryLabel } from "@/lib/utils";
import { Achievement } from "@/lib/types";

interface AchievementsProps {
  achievements: Achievement[];
}

const categoryIcons = {
  certification: Award,
  leadership: Users,
  academic: GraduationCap,
  extracurricular: Star,
};

export function Achievements({ achievements }: AchievementsProps) {
  const publishedAchievements = achievements.filter(a => a.is_published).sort((a, b) => a.order - b.order);

  if (publishedAchievements.length === 0) {
    return (
      <section id="achievements" className="relative section-container" aria-labelledby="achievements-heading">
        <div className="text-center py-12">
          <div className="glass-card p-12 max-w-md mx-auto">
            <Award className="h-16 w-16 mx-auto text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Achievements Yet</h3>
            <p className="text-slate-400">Add achievements from the admin dashboard to showcase them here.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="achievements" className="relative section-container" aria-labelledby="achievements-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border-primary/20 text-primary text-sm font-medium mb-6"
          >
            <Medal className="h-4 w-4" />
            Achievements
          </motion.span>
          <motion.h2
            id="achievements-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Recognitions & Honors
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Certifications, leadership roles, and academic excellence that define my engineering journey
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {publishedAchievements.map((achievement, index) => (
            <motion.article
              key={achievement.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={cn(
                "glass-card p-6 relative overflow-hidden",
                "hover:border-primary/50 transition-all duration-500",
                "group"
              )}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-3xl" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "w-14 h-14 rounded-xl flex items-center justify-center",
                    "bg-primary/10 text-primary border border-primary/20"
                  )}>
                    {(() => {
                      const IconComponent = categoryIcons[achievement.category];
                      return IconComponent ? <IconComponent className="h-7 w-7" /> : null;
                    })()}
                  </div>
                  <span className={cn(
                    "px-2 py-1 rounded-full text-xs font-medium",
                    getCategoryColor(achievement.category)
                  )}>
                    {getCategoryLabel(achievement.category)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {achievement.title}
                </h3>
                
                <p className="text-sm text-slate-400 mb-3 leading-relaxed">
                  {achievement.description}
                </p>

                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Shield className="h-3 w-3" />
                    {achievement.organization}
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    {new Date(achievement.date).getFullYear()}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.3 }}
          className="mt-16 glass-card p-8 rounded-2xl border-primary/20"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center flex items-center justify-center gap-2">
            <Trophy className="h-7 w-7 text-primary" />
            Featured Achievement
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, value: "AICPE", label: "Professional AutoCAD Certification" },
              { icon: Shield, value: "NCC", label: "Cadet - Leadership & Discipline" },
              { icon: Star, value: "Team", label: "Collaborative Engineering Projects" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-gradient-primary mb-1">{item.value}</div>
                <p className="text-sm text-slate-400">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}