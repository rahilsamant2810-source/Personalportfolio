"use client";

import { motion } from "framer-motion";
import { FileText, ExternalLink, Download, Eye, Shield, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Certification } from "@/lib/types";
import { formatDate, formatDateShort } from "@/lib/utils";

interface CertificationsProps {
  certifications: Certification[];
}

export function Certifications({ certifications }: CertificationsProps) {
  const publishedCerts = certifications.filter(c => c.is_published).sort((a, b) => a.order - b.order);

  if (publishedCerts.length === 0) {
    return (
      <section id="certifications" className="relative section-container" aria-labelledby="certifications-heading">
        <div className="text-center py-12">
          <div className="glass-card p-12 max-w-md mx-auto">
            <FileText className="h-16 w-16 mx-auto text-slate-500 mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No Certifications Yet</h3>
            <p className="text-slate-400">Add certifications from the admin dashboard to showcase them here.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="certifications" className="relative section-container" aria-labelledby="certifications-heading">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
      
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
            <Shield className="h-4 w-4" />
            Certifications
          </motion.span>
          <motion.h2
            id="certifications-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Professional Certifications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subtitle mx-auto"
          >
            Verified credentials and professional certifications in engineering and design
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-6"
        >
          {publishedCerts.map((cert, index) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={cn(
                "glass-card p-6 md:p-8 relative overflow-hidden group",
                "hover:border-primary/50 transition-all duration-500"
              )}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-3xl" />
              
              <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="flex flex-col md:flex-row md:items-start gap-6 flex-1 min-w-0">
                  {cert.image_url && (
                    <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0 rounded-xl overflow-hidden border border-card-border bg-background">
                      <img
                        src={cert.image_url}
                        alt={`${cert.title} certificate`}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                        "bg-primary/10 text-primary border border-primary/20"
                      )}>
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-foreground truncate">{cert.title}</h3>
                        <p className="text-sm text-slate-400">{cert.issuer}</p>
                      </div>
                    </div>

                    <p className="text-slate-300 mb-4 leading-relaxed max-w-2xl">{cert.description}</p>

                    <div className="flex flex-wrap gap-3 mb-4">
                      {cert.skills.slice(0, 5).map((skill) => (
                        <span key={skill} className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 5 && (
                        <span className="px-2.5 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-medium">
                          +{cert.skills.length - 5} more
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Issued: {formatDate(cert.date)}
                      </span>
                      {cert.expiry_date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Expires: {formatDate(cert.expiry_date)}
                        </span>
                      )}
                      {cert.credential_id && (
                        <span className="flex items-center gap-1 font-mono text-xs">
                          ID: {cert.credential_id}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {cert.verification_url && (
                    <a
                      href={cert.verification_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                      aria-label={`Verify ${cert.title} certification`}
                    >
                      <Shield className="h-4 w-4" />
                      Verify
                    </a>
                  )}
                  {cert.pdf_url && (
                    <a
                      href={cert.pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center gap-2"
                      aria-label={`View ${cert.title} PDF`}
                    >
                      <FileText className="h-4 w-4" />
                      View PDF
                    </a>
                  )}
                  {cert.image_url && (
                    <button
                      className="btn-secondary flex items-center gap-2"
                      aria-label={`View ${cert.title} certificate image`}
                    >
                      <Eye className="h-4 w-4" />
                      View Image
                    </button>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}