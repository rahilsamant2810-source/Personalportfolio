"use client";

import { motion } from "framer-motion";
import { Plane, Zap, Wind, Cpu, Radio, Rocket, Building2, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import { AviationInterest } from "@/lib/types";

interface AviationInterestsProps {
  interests: AviationInterest[];
}

const categoryIcons = {
  aircraft: Plane,
  propulsion: Zap,
  aerodynamics: Wind,
  avionics: Cpu,
  drones: Radio,
  space: Rocket,
  companies: Building2,
};

const categoryColors = {
  aircraft: "from-blue-500 to-cyan-500",
  propulsion: "from-orange-500 to-red-500",
  aerodynamics: "from-cyan-500 to-teal-500",
  avionics: "from-purple-500 to-violet-500",
  drones: "from-emerald-500 to-green-500",
  space: "from-indigo-500 to-purple-500",
  companies: "from-red-500 to-pink-500",
};

type CategoryKey = keyof typeof categoryIcons;

export function AviationInterests({ interests }: AviationInterestsProps) {
  const publishedInterests = interests.filter(i => i.is_published).sort((a, b) => a.order - b.order);

  if (publishedInterests.length === 0) {
    return (
      <section id="aviation-interests" className="relative section-container" aria-labelledby="aviation-heading">
        <div className="text-center py-12">
          <div className="glass-card p-12 max-w-md mx-auto">
            <Plane className="h-16 w-16 mx-auto text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Aviation Interests Yet</h3>
            <p className="text-slate-400">Add aviation interests from the admin dashboard to showcase them here.</p>
          </div>
        </div>
      </section>
    );
  }

  const categories = [...new Set(publishedInterests.map(i => i.category))];

  return (
    <section id="aviation-interests" className="relative section-container" aria-labelledby="aviation-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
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
            <Plane className="h-4 w-4" />
            Aviation Interests
          </motion.span>
          <motion.h2
            id="aviation-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Aerospace Passion Areas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Deep interest in aircraft design, propulsion systems, aerodynamics, and space exploration
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-12"
        >
          {categories.map((category, catIndex) => {
            const categoryInterests = publishedInterests.filter(i => i.category === category);
            const Icon = categoryIcons[category as CategoryKey] || Target;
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
                    <h3 className="text-2xl font-bold text-foreground capitalize">{category}</h3>
                    <p className="text-sm text-slate-400">{categoryInterests.length} topic{categoryInterests.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryInterests.map((interest, index) => (
                    <motion.article
                      key={interest.id}
                      initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05, duration: 0.5 }}
                      className={cn(
                        "glass-card p-6 relative overflow-hidden group",
                        "hover:border-primary/50 transition-all duration-500 card-hover"
                      )}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {interest.image_url && (
                        <div className="relative aspect-video mb-4 rounded-xl overflow-hidden">
                          <img
                            src={interest.image_url}
                            alt={interest.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                      )}

                      <div className="relative z-10">
                        <h4 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {interest.title}
                        </h4>
                        
                        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
                          {interest.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {interest.tags.slice(0, 4).map((tag) => (
                            <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs font-medium">
                              {tag}
                            </span>
                          ))}
                          {interest.tags.length > 4 && (
                            <span className="px-2 py-1 bg-slate-800 text-slate-300 rounded text-xs font-medium">
                              +{interest.tags.length - 4}
                            </span>
                          )}
                        </div>

                        {interest.external_url && (
                          <a
                            href={interest.external_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary-glow transition-colors font-medium"
                            aria-label={`Learn more about ${interest.title}`}
                          >
                            Explore
                            <Plane className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </a>
                        )}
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
            <Rocket className="h-7 w-7 text-primary" />
            Dream Companies & Organizations
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Boeing", desc: "Commercial Aircraft", icon: Building2 },
              { name: "Airbus", desc: "Aerospace Innovation", icon: Building2 },
              { name: "Rolls-Royce", desc: "Propulsion Systems", icon: Zap },
              { name: "NASA", desc: "Space Exploration", icon: Rocket },
              { name: "ISRO", desc: "Space Research", icon: Rocket },
              { name: "DRDO", desc: "Defense R&D", icon: Target },
              { name: "HAL", desc: "Aircraft Manufacturing", icon: Plane },
              { name: "SpaceX", desc: "Space Transportation", icon: Rocket },
            ].map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="flex items-center gap-4 p-4 bg-background rounded-xl border border-card-border hover:border-primary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <company.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{company.name}</p>
                  <p className="text-sm text-slate-400">{company.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}