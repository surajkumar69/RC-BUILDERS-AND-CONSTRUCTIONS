"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import { WHY_CHOOSE_PILLARS } from "@/data/company";

export function WhyChooseUsSection() {
  return (
    <section className="relative py-20 lg:py-24 bg-[#081C2B] text-white overflow-hidden">
      {/* Diagonal Red/White Geometric Background Band */}
      <div
        className="absolute inset-y-0 left-0 w-2 bg-[#E30613]"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute -bottom-24 -left-24 w-96 h-96 bg-[#E30613]/15 rotate-45 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The RC Builders Advantage"
          title="Why Choose RC Builders & Constructions"
          subtitle="Built on civil engineering integrity, transparent cost clarity, and enduring architectural value."
          dark
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group relative bg-[#0C293F] border border-white/10 hover:border-[#E30613] p-7 rounded-sm transition-all shadow-lg"
            >
              {/* Top corner diagonal cut accent */}
              <div
                className="absolute top-0 right-0 w-10 h-10 bg-[#E30613]/80 group-hover:bg-[#E30613] transition-colors"
                style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
              />

              <div className="flex items-center gap-3 mb-4">
                <span className="font-display font-extrabold text-2xl text-[#E30613]">
                  {pillar.index}
                </span>
                <span className="h-[1px] w-8 bg-white/25" />
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              </div>

              <h3 className="font-display font-bold text-xl text-white">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
