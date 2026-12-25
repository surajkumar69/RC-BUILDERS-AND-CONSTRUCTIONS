"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Calculator, MessageCircle, ArrowRight } from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import { CONSTRUCTION_PACKAGES, COMPANY_INFO } from "@/data/company";

function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function PackagesSection() {
  const [sqft, setSqft] = useState<number>(1500);

  return (
    <section
      id="packages"
      className="relative py-20 lg:py-28 bg-architectural-grey overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transparent Construction Packages"
          title="Turnkey Construction Packages & Pricing"
          subtitle="Choose the construction tier aligned with your budget and architectural goals — clear per-square-foot pricing with zero hidden charges."
        />

        {/* Official Uploaded RC Builders Rate Card Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mb-12 mx-auto max-w-5xl rounded-sm overflow-hidden border-2 border-[#081C2B] bg-[#0B0920] shadow-2xl"
        >
          <img
            src="/images/rc-pricing-banner.jpg"
            alt="RC Builders and Constructions official rate card banner: Budget ₹1,799/sft onwards, Silver ₹1,999/sft onwards, Gold ₹2,199/sft onwards — S. Raju, B.Tech Civil Engineer, Budvel"
            loading="lazy"
            className="w-full h-auto block object-contain"
          />
        </motion.div>

        {/* Red & White Premium Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-7 items-stretch">
          {CONSTRUCTION_PACKAGES.map((pkg, idx) => {
            const isFeatured = Boolean(pkg.featured);
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative rounded-sm overflow-hidden flex flex-col justify-between transition-all ${
                  isFeatured
                    ? "bg-white ring-2 ring-[#E30613] shadow-2xl lg:-translate-y-2"
                    : "bg-white border border-slate-200 shadow-lg hover:shadow-xl"
                }`}
              >
                {/* Header Band: Brochure Red & White Contrast */}
                <div>
                  <div
                    className={`relative px-7 pt-7 pb-8 overflow-hidden ${
                      isFeatured
                        ? "bg-[#E30613] text-white"
                        : "bg-[#081C2B] text-white"
                    }`}
                  >
                    {/* Geometric Diagonal Overlay */}
                    <div
                      className="absolute bottom-0 right-0 w-32 h-16 bg-white/10 pointer-events-none"
                      style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }}
                    />

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-3 py-1 text-[11px] font-bold uppercase tracking-widest rounded-sm ${
                          isFeatured
                            ? "bg-white text-[#E30613]"
                            : "bg-[#E30613] text-white"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <span className="text-xs font-mono text-white/75">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-2xl tracking-tight">
                      {pkg.name}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-1.5">
                      <span className="font-display font-extrabold text-4xl sm:text-5xl">
                        {pkg.priceLabel}
                      </span>
                      <span className="text-sm font-medium text-white/90">
                        / sq.ft onwards
                      </span>
                    </div>
                  </div>

                  {/* Body Highlights */}
                  <div className="p-7 space-y-5">
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {pkg.summary}
                    </p>

                    <div className="h-[1px] bg-slate-200" />

                    <ul className="space-y-3">
                      {pkg.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#E30613] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Footer CTAs */}
                <div className="px-7 pb-7 pt-2 space-y-2.5">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
                      `Hello RC Builders and Constructions, I am interested in the ${pkg.name} (${pkg.priceLabel} per sq.ft). Please share the detailed specifications.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-xs font-bold uppercase tracking-wider rounded-sm transition-all ${
                      isFeatured
                        ? "bg-[#E30613] hover:bg-[#B9040F] text-white shadow-md shadow-[#E30613]/25"
                        : "bg-[#081C2B] hover:bg-[#E30613] text-white"
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    Get {pkg.name} Specs
                  </a>
                  <a
                    href="#contact"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 text-xs font-bold uppercase tracking-wider text-[#081C2B] hover:text-[#E30613] border border-slate-200 hover:border-[#E30613] rounded-sm transition-colors"
                  >
                    Book Free Consultation
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Construction Cost Estimator */}
        <div className="mt-14 bg-white border-2 border-[#081C2B] rounded-sm shadow-xl overflow-hidden">
          <div className="bg-[#081C2B] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#E30613] rounded-sm">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg sm:text-xl">
                  Interactive Construction Cost Estimator
                </h3>
                <p className="text-xs text-slate-300">
                  Adjust your planned built-up area (sq.ft) to compare estimates
                  across all three packages.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#E30613] bg-white/10 px-3 py-1.5 rounded-sm">
              Instant Package Comparison
            </span>
          </div>

          <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="sqft-input"
                  className="text-sm font-bold text-[#081C2B] uppercase tracking-wider"
                >
                  Built-Up Area (sq.ft)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="sqft-input"
                    type="number"
                    min={400}
                    max={25000}
                    step={50}
                    value={sqft}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      if (!Number.isNaN(val)) {
                        setSqft(Math.max(0, Math.min(25000, val)));
                      }
                    }}
                    className="w-28 px-3 py-1.5 text-right font-display font-bold text-[#081C2B] border border-slate-300 rounded-sm focus:outline-none focus:border-[#E30613]"
                  />
                  <span className="text-xs font-semibold text-slate-500">
                    sq.ft
                  </span>
                </div>
              </div>

              <input
                type="range"
                min={600}
                max={6000}
                step={50}
                value={Math.min(6000, Math.max(600, sqft))}
                onChange={(e) => setSqft(Number(e.target.value))}
                aria-label="Built-up area slider in square feet"
                className="w-full accent-[#E30613] cursor-pointer"
              />

              <div className="flex justify-between text-[11px] font-medium text-slate-500">
                <span>600 sq.ft</span>
                <span>1,500 sq.ft</span>
                <span>3,000 sq.ft</span>
                <span>6,000+ sq.ft</span>
              </div>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-4">
              {CONSTRUCTION_PACKAGES.map((pkg) => {
                const total = Math.max(0, sqft) * pkg.pricePerSqFt;
                return (
                  <div
                    key={pkg.id}
                    className={`p-4 rounded-sm border transition-all ${
                      pkg.featured
                        ? "bg-[#E30613]/5 border-[#E30613]"
                        : "bg-[#F3F5F8] border-slate-200"
                    }`}
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                      {pkg.name}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {pkg.priceLabel} × {sqft.toLocaleString("en-IN")} sq.ft
                    </p>
                    <p className="font-display font-extrabold text-xl text-[#081C2B] mt-2">
                      {formatINR(total)}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
