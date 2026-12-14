"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  DraftingCompass,
  Layers,
  Sofa,
  Hammer,
  ClipboardCheck,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import {
  CORE_SERVICES,
  SPECIALIZED_SERVICES,
  COMPANY_INFO,
  type CoreService,
  type SpecializedCategory,
} from "@/data/company";

const ICON_MAP: Record<CoreService["iconName"], React.ElementType> = {
  Home,
  Building2,
  DraftingCompass,
  Layers,
  Sofa,
  Hammer,
  ClipboardCheck,
};

const CATEGORIES: SpecializedCategory[] = [
  "All",
  "Planning & Design",
  "Civil & Execution",
  "Interiors & Finishing",
  "Advisory & Utilities",
];

export function ServicesSection() {
  const [activeCategory, setActiveCategory] =
    useState<SpecializedCategory>("All");

  const filteredSpecialized =
    activeCategory === "All"
      ? SPECIALIZED_SERVICES
      : SPECIALIZED_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="relative py-20 lg:py-28 bg-navy-geometric text-white overflow-hidden"
    >
      {/* Diagonal Corporate Red Corner Ribbon */}
      <div
        className="hidden lg:block absolute top-0 right-0 w-72 h-72 pointer-events-none opacity-90"
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-[#E30613]"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 40% 0)" }}
        />
        <div
          className="absolute top-0 right-0 w-44 h-44 bg-white/10"
          style={{ clipPath: "polygon(100% 0, 100% 100%, 25% 0)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Core & Consultant Services"
          title="Comprehensive Architectural, Civil & Turnkey Solutions"
          subtitle="From land surveying, Vasthu consultation, and structural blueprints to complete construction, waterproofing, false ceilings, and interior wood works."
          dark
        />

        {/* 7 Core Service Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className={`group bg-[#0C293F]/85 backdrop-blur-sm border border-white/10 hover:border-[#E30613] p-6 rounded-sm transition-all duration-300 flex flex-col justify-between shadow-lg hover:-translate-y-1 ${
                  idx === 0 ? "xl:col-span-2 bg-gradient-to-br from-[#0C293F] to-[#133956]" : ""
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-sm bg-[#E30613] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-mono font-bold text-white/30 group-hover:text-[#E30613] transition-colors">
                      0{idx + 1}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C5A059] mb-1">
                    {service.subtitle}
                  </p>
                  <h3 className="font-display font-bold text-xl text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
                      `Hello RC Builders and Constructions, I would like to enquire about ${service.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#E30613] transition-colors"
                  >
                    Enquire Service
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Complete 14 Specialized Consultant & Execution Services Directory */}
        <div className="mt-16 bg-white text-[#1E293B] rounded-sm shadow-2xl overflow-hidden border-t-4 border-[#E30613]">
          <div className="p-6 sm:p-8 lg:p-10 bg-[#F3F5F8] border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E30613]">
                <span className="w-2 h-2 bg-[#E30613]" />
                Complete 14-Point Service Portfolio
              </span>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#081C2B] mt-1">
                All Consultant &amp; Specialized Execution Services
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Choose individual technical services or combine them into a full
                turnkey construction package.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#E30613] text-white shadow-sm"
                        : "bg-white text-[#081C2B] border border-slate-300 hover:border-[#081C2B]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 bg-architectural-grid">
            {filteredSpecialized.map((item) => (
              <div
                key={item.name}
                className="group bg-white border border-slate-200 hover:border-[#E30613] p-5 rounded-sm shadow-xs hover:shadow-md transition-all flex items-start gap-3.5"
              >
                <div className="mt-0.5 w-6 h-6 rounded-sm bg-[#081C2B] group-hover:bg-[#E30613] text-white flex items-center justify-center shrink-0 transition-colors">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#E30613]">
                    {item.category}
                  </span>
                  <h4 className="font-display font-bold text-base text-[#081C2B] mt-0.5">
                    {item.name}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
