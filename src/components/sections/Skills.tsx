"use client";

import { motion } from "framer-motion";
import { Cpu, Box, Wrench, Code, Users, Database, Globe, Zap } from "lucide-react";
import { cn, getCategoryLabel, getCategoryColor } from "@/lib/utils";
import { Skill } from "@/lib/types";

interface SkillsProps {
  skills: Skill[];
}

const categoryIcons = {
  cad: Box,
  mechanical: Wrench,
  embedded: Cpu,
  programming: Code,
  soft: Users,
  other: Zap,
};

const categoryColors = {
  cad: "from-violet-500 to-purple-500",
  mechanical: "from-slate-500 to-gray-500",
  embedded: "from-amber-500 to-orange-500",
  programming: "from-blue-500 to-cyan-500",
  soft: "from-pink-500 to-rose-500",
  other: "from-emerald-500 to-teal-500",
};

type CategoryKey = keyof typeof categoryIcons;

export function Skills({ skills }: SkillsProps) {
  const publishedSkills = skills.filter(s => s.is_published).sort((a, b) => a.order - b.order);

  if (publishedSkills.length === 0) {
    return (
      <section id="skills" className="relative section-container" aria-labelledby="skills-heading">
        <div className="text-center py-12">
          <div className="glass-card p-12 max-w-md mx-auto">
            <Code className="h-16 w-16 mx-auto text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Skills Yet</h3>
            <p className="text-slate-400">Add skills from the admin dashboard to showcase them here.</p>
          </div>
        </div>
      </section>
    );
  }

  const categories = [...new Set(publishedSkills.map(s => s.category))];

  return (
    <section id="skills" className="relative section-container" aria-labelledby="skills-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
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
            <Code className="h-4 w-4" />
            Technical Skills
          </motion.span>
          <motion.h2
            id="skills-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Engineering Expertise
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Proficient in CAD design, mechanical engineering, embedded systems, and programming
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {categories.map((category, catIndex) => {
            const categorySkills = publishedSkills.filter(s => s.category === category);
            const Icon = categoryIcons[category as CategoryKey] || Zap;
            const gradient = categoryColors[category as CategoryKey] || "from-primary to-primary-glow";

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIndex * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center",
                    `bg-gradient-to-br ${gradient}`,
                    "text-white"
                  )}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">{getCategoryLabel(category)}</h3>
                    <p className="text-sm text-slate-400">{categorySkills.length} skill{categorySkills.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categorySkills.map((skill, index) => (
                    <motion.article
                      key={skill.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.5 }}
                      className={cn(
                        "glass-card p-5 relative overflow-hidden group",
                        "hover:border-primary/50 transition-all duration-500"
                      )}
                    >
                      <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-b" style={{ background: `linear-gradient(to bottom, var(--tw-gradient-from), var(--tw-gradient-to))` }} />
                      
                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-3">
                          <h4 className="font-semibold text-foreground">{skill.name}</h4>
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="text-xs font-bold">{skill.proficiency}%</span>
                          </div>
                        </div>

                        {skill.description && (
                          <p className="text-sm text-slate-400 mb-4 line-clamp-2">{skill.description}</p>
                        )}

                        <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.proficiency}%` }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 + 0.2, duration: 1, ease: "easeOut" }}
                            className="h-full rounded-full bg-gradient-to-r"
                            style={{ background: `linear-gradient(to right, var(--tw-gradient-from), var(--tw-gradient-to))` }}
                          />
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.5 }}
          className="mt-16 glass-card p-8 rounded-2xl border-primary/20"
        >
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center flex items-center justify-center gap-2">
            <Database className="h-7 w-7 text-primary" />
            Currently Learning
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "ANSYS Fluent", desc: "CFD Simulation", icon: Globe },
              { name: "MATLAB/Simulink", desc: "Control Systems", icon: Cpu },
              { name: "CATIA V5", desc: "Advanced CAD", icon: Box },
              { name: "ROS 2", desc: "Robotics Middleware", icon: Zap },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-background rounded-xl border border-card-border"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <item.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}