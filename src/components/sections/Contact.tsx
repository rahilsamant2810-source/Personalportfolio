"use client";

import { motion } from "framer-motion";
import { Mail, Link, GitBranch, MapPin, Phone, Send, MessageSquare, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface ContactProps {
  email: string;
  linkedin: string;
  github: string;
  location: string;
}

export function Contact({ email, linkedin, github, location }: ContactProps) {
  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Link,
      label: "LinkedIn",
      value: "Connect with me",
      href: linkedin,
      external: true,
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: GitBranch,
      label: "GitHub",
      value: "View my code",
      href: github,
      external: true,
      color: "from-slate-500 to-gray-500",
    },
    {
      icon: MapPin,
      label: "Location",
      value: location,
      href: "#",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section id="contact" className="relative section-container" aria-labelledby="contact-heading">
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
            <MessageSquare className="h-4 w-4" />
            Get In Touch
          </motion.span>
          <motion.h2
            id="contact-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Let's Collaborate
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Open to aerospace engineering opportunities, research collaborations, and innovative projects
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="glass-card p-6 border-primary/20">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <MessageSquare className="h-6 w-6 text-primary" />
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactItems.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-background rounded-xl border border-card-border hover:border-primary/30 transition-all duration-300 group"
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-white",
                      `bg-gradient-to-br ${item.color}`
                    )}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="font-medium text-foreground group-hover:text-primary transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <FileText className="h-6 w-6 text-primary" />
                Collaboration Interests
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  "UAV/Drone Design",
                  "Propulsion Systems",
                  "CFD & Aerodynamics",
                  "Structural Analysis",
                  "Embedded Systems",
                  "CAD & 3D Modeling",
                  "Control Systems",
                  "Research Projects",
                ].map((interest, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-2 p-3 bg-background rounded-lg border border-card-border"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-slate-300">{interest}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Send className="h-6 w-6 text-primary" />
              Send a Message
            </h3>
            <form className="space-y-4" action="https://formspree.io/f/your-form-id" method="POST">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background placeholder:text-slate-500"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background placeholder:text-slate-500"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-slate-300 mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
                >
                  <option value="">Select a topic</option>
                  <option value="job">Job Opportunity</option>
                  <option value="internship">Internship</option>
                  <option value="collaboration">Research Collaboration</option>
                  <option value="project">Project Inquiry</option>
                  <option value="mentorship">Mentorship</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="w-full px-4 py-3 rounded-lg bg-background border border-card-border focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background placeholder:text-slate-500 resize-y"
                  placeholder="Tell me about your project, opportunity, or just say hello..."
                />
              </div>
              <button
                type="submit"
                className="btn-primary w-full group"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </button>
            </form>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.4 }}
          className="glass-card p-8 rounded-2xl border-primary/20 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Available for Opportunities
          </h3>
          <p className="text-slate-400 mb-6 max-w-2xl mx-auto">
            I'm actively seeking internships, full-time positions, and research collaborations in aerospace engineering. 
            Let's build the future of flight together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Link className="mr-2 h-5 w-5" />
              Connect on LinkedIn
            </a>
            <a
              href={`mailto:${email}`}
              className="btn-secondary"
            >
              <Mail className="mr-2 h-5 w-5" />
              Email Me Directly
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}