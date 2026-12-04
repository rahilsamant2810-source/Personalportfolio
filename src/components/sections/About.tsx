"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Target, Users, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

interface AboutProps {
  bio: string;
  education: string;
  field: string;
  ambitions: string[];
  journey: Array<{
    year: string;
    title: string;
    description: string;
    icon: string;
  }>;
}

const icons = {
  graduation: GraduationCap,
  award: Award,
  target: Target,
  users: Users,
  rocket: Rocket,
};

type IconName = keyof typeof icons;

export function About({ bio, education, field, ambitions, journey }: AboutProps) {
  const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "10+", label: "Projects Completed" },
    { value: "5+", label: "Certifications" },
    { value: "∞", label: "Passion for Aviation" },
  ];

  return (
    <section id="about" className="relative section-container" aria-labelledby="about-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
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
            <Rocket className="h-4 w-4" />
            About Me
          </motion.span>
          <motion.h2
            id="about-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Engineering My Way Into The Skies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Mechanical Engineering student at PCCOE, Pune with a relentless passion for aerospace engineering, 
            UAV design, and propulsion systems.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 mb-16"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6 border-primary/20">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <GraduationCap className="h-6 w-6 text-primary" />
                Education & Background
              </h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                {bio}
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {education}
                </span>
                <span className="px-3 py-1 bg-slate-700 text-slate-300 rounded-full text-sm">
                  {field}
                </span>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Target className="h-6 w-6 text-primary" />
                Career Ambitions
              </h3>
              <ul className="space-y-3">
                {ambitions.map((ambition, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3 text-slate-300"
                  >
                    <div className="w-2 h-2 mt-2 rounded-full bg-primary flex-shrink-0" />
                    <span>{ambition}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Award className="h-6 w-6 text-primary" />
                Key Highlights
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center p-4 bg-background rounded-lg border border-card-border"
                  >
                    <div className="text-3xl font-bold text-gradient-primary">{stat.value}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Rocket className="h-6 w-6 text-primary" />
                Engineering Journey
              </h3>
              <div className="space-y-6">
                {journey.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4"
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      "bg-primary/10 text-primary border border-primary/20"
                    )}>
                      {(() => {
                        const IconComponent = icons[item.icon as IconName];
                        return IconComponent ? <IconComponent className="h-6 w-6" /> : null;
                      })()}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-primary">{item.year}</span>
                        <span className="text-xs text-slate-500 uppercase tracking-wide">Milestone</span>
                      </div>
                      <h4 className="font-semibold text-foreground">{item.title}</h4>
                      <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="glass-card p-8 rounded-2xl border-primary/20"
        >
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center flex items-center justify-center gap-2">
            <Users className="h-6 w-6 text-primary" />
            Core Values
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Target, title: "Precision", desc: "Attention to detail in every design calculation and engineering decision" },
              { icon: Rocket, title: "Innovation", desc: "Pushing boundaries with cutting-edge aerospace technologies" },
              { icon: Award, title: "Excellence", desc: "Commitment to highest standards in engineering practice" },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-4"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <value.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
                <p className="text-sm text-slate-400">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}