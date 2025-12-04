import React from 'react';
import { motion } from 'framer-motion';

// --- Types ---
export interface CardProps {
  title?: React.ReactNode;
  icon?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export interface SectionProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export interface BadgeProps {
  icon?: React.ReactNode;
  label: string;
}

// --- Components ---

export const Badge: React.FC<BadgeProps> = ({ icon, label }) => (
  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20 text-xs font-semibold uppercase tracking-wider">
    {icon}
    <span>{label}</span>
  </span>
);

export const Section: React.FC<SectionProps> = ({ title, subtitle, children, className = "" }) => {
  return (
    <motion.section 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className={`py-20 border-b border-slate-800/50 last:border-0 relative ${className}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {(subtitle || title) && (
          <div className="mb-12">
            {subtitle && (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-sm font-bold text-slate-500 uppercase tracking-[0.2em] mb-3"
              >
                {subtitle}
              </motion.div>
            )}
            {title && (
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-semibold text-white tracking-tight"
              >
                {title}
              </motion.h2>
            )}
          </div>
        )}
        {children}
      </div>
    </motion.section>
  );
};

export const Card: React.FC<CardProps> = ({ title, icon, children, className = "", delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -5, borderColor: "rgba(56, 189, 248, 0.3)" }}
      className={`h-full bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden group ${className}`}
    >
      {/* Subtle shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/0 via-sky-500/0 to-sky-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {(title || icon) && (
        <div className="flex items-center gap-3 mb-4 relative z-10">
          {icon && <div className="text-sky-400">{icon}</div>}
          {title && <h5 className="text-lg font-semibold text-slate-100">{title}</h5>}
        </div>
      )}
      <div className="text-slate-400 text-sm md:text-base leading-relaxed relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export const List: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-2">
    {items.map((item, idx) => (
      <li key={idx} className="flex items-start gap-2">
        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export const Highlight: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-sky-400 font-medium">{children}</span>
);
