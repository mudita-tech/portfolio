import React from 'react';
import { motion } from 'framer-motion';
import { services } from '../data/portfolioData';
import { Globe, Palette, Layers, ShoppingBag, ShieldCheck, Zap, Check } from 'lucide-react';

const serviceIcons = {
  Globe: Globe,
  Palette: Palette,
  Layers: Layers,
  ShoppingBag: ShoppingBag,
  ShieldCheck: ShieldCheck,
  Zap: Zap,
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-400">
            What I Offer
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Comprehensive Web & WordPress Services
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400">
            End-to-end solutions spanning custom design, CMS implementation, e-commerce customization, speed optimization, and ongoing maintenance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon] || Globe;

            return (
              <div
                key={service.title}
                className="group glass-panel p-7 rounded-2xl flex flex-col justify-between space-y-6 hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
                  <h4 className="text-[11px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold">
                    Core Deliverables
                  </h4>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                        <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
