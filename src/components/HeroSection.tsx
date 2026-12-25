"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  ShieldCheck,
  Building,
  IndianRupee,
  Phone,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

const HERO_PILLARS = [
  {
    icon: ShieldCheck,
    label: "B.Tech Civil Engineer Led",
    sub: "Shabad Raju, Founder & MD",
  },
  {
    icon: Compass,
    label: "Vasthu & Structural Design",
    sub: "Floor Plans to 3D Elevations",
  },
  {
    icon: Building,
    label: "Residential & Commercial",
    sub: "Complete Turnkey Execution",
  },
  {
    icon: IndianRupee,
    label: "Packages from ₹1,799 / sq.ft",
    sub: "Budget, Silver & Gold Tiers",
  },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative bg-[#081C2B] text-white overflow-hidden"
    >
      {/* Background Cinematic Architectural Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-architecture.jpg"
          alt="Modern Luxury Architectural Residence by RC Builders and Constructions"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80"
        />
        {/* Brochure-inspired geometric deep navy gradient + sharp diagonal overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(5, 19, 30, 0.96) 0%, rgba(8, 28, 43, 0.88) 46%, rgba(8, 28, 43, 0.35) 100%)",
          }}
        />
        {/* Subtle Architectural Grid Overlay */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Diagonal Red & White Geometric Brochure Accent Stripes (Right Edge) */}
      <div
        className="hidden lg:block absolute top-0 right-0 w-36 h-full pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 right-[-20px] w-28 h-[58%] bg-[#E30613]/90"
          style={{ clipPath: "polygon(60% 0, 100% 0, 100% 100%, 0% 100%)" }}
        />
        <div
          className="absolute top-[18%] right-6 w-2 h-44 bg-white/85"
          style={{ transform: "skewX(-18deg)" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Geometric Eyebrow Pill */}
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 px-4 py-2 rounded-sm">
              <span className="w-2.5 h-2.5 bg-[#E30613] rotate-45" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-slate-100">
                Budwel • Rajendranagar • Hyderabad
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-white">
              BUILDING YOUR DREAMS WITH{" "}
              <span className="text-[#E30613] relative inline-block">
                QUALITY AND TRUST.
                <span className="block h-1 w-full bg-[#E30613] mt-1" />
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-xl font-semibold text-[#C5A059] tracking-wide font-display">
              &ldquo;{COMPANY_INFO.tagline}&rdquo;
            </p>

            {/* Supporting Introduction */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              Led by{" "}
              <strong className="text-white font-semibold">
                Shabad Raju (B.Tech – Civil Engineer)
              </strong>
              , <strong className="text-white">RC Builders and Constructions</strong>{" "}
              delivers precision residential &amp; commercial construction, architectural
              planning, structural design, Vasthu consultation, and bespoke interior
              work across Hyderabad.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#E30613] hover:bg-[#B9040F] text-white font-bold text-sm uppercase tracking-wider rounded-sm shadow-xl shadow-[#E30613]/30 transition-all hover:-translate-y-0.5"
              >
                Explore Our Services
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-white text-[#081C2B] hover:bg-slate-100 font-bold text-sm uppercase tracking-wider rounded-sm shadow-lg transition-all hover:-translate-y-0.5"
              >
                Get In Touch
              </a>

              <a
                href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                className="inline-flex items-center gap-2 px-5 py-4 border border-white/30 hover:border-white text-white font-semibold text-sm rounded-sm backdrop-blur-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E30613]" />
                {COMPANY_INFO.contacts.primaryPhone}
              </a>
            </div>
          </motion.div>

          {/* Right Branded Identity Card (Floating over Architectural Backdrop) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="lg:col-span-5 flex lg:justify-end"
          >
            <div className="w-full max-w-md bg-[#081C2B]/85 backdrop-blur-md border border-white/15 rounded-sm p-6 sm:p-7 shadow-2xl relative overflow-hidden">
              {/* Top red-white diagonal accent bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E30613] via-white to-[#E30613]" />

              <div className="flex items-center gap-4 pb-5 border-b border-white/10">
                <div className="relative w-18 h-18 rounded-full overflow-hidden ring-2 ring-[#E30613] shrink-0 bg-[#081C2B]">
                  <Image
                    src={COMPANY_INFO.logoPath}
                    alt="RC Builders and Constructions Emblem"
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E30613]">
                    Verified Turnkey Partner
                  </p>
                  <h2 className="font-display font-bold text-lg text-white leading-snug mt-0.5">
                    {COMPANY_INFO.name}
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {COMPANY_INFO.tagline}
                  </p>
                </div>
              </div>

              <div className="pt-5 space-y-3">
                <div className="flex items-center justify-between text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  <span>Turnkey Construction Rates</span>
                  <span className="text-[#E30613] font-bold">Hyderabad</span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  <a
                    href="#packages"
                    className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E30613]/60 rounded-sm p-3 text-center transition-all"
                  >
                    <p className="text-[11px] text-slate-300 font-semibold">
                      Budget
                    </p>
                    <p className="font-display font-extrabold text-base text-white mt-0.5">
                      ₹1,799
                    </p>
                    <p className="text-[10px] text-slate-400">per sq.ft+</p>
                  </a>
                  <a
                    href="#packages"
                    className="bg-[#E30613] hover:bg-[#B9040F] border border-[#E30613] rounded-sm p-3 text-center transition-all shadow-md"
                  >
                    <p className="text-[11px] text-white/90 font-semibold">
                      Silver
                    </p>
                    <p className="font-display font-extrabold text-base text-white mt-0.5">
                      ₹1,999
                    </p>
                    <p className="text-[10px] text-white/85">per sq.ft+</p>
                  </a>
                  <a
                    href="#packages"
                    className="bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#E30613]/60 rounded-sm p-3 text-center transition-all"
                  >
                    <p className="text-[11px] text-slate-300 font-semibold">
                      Gold
                    </p>
                    <p className="font-display font-extrabold text-base text-white mt-0.5">
                      ₹2,199
                    </p>
                    <p className="text-[10px] text-slate-400">per sq.ft+</p>
                  </a>
                </div>
                <p className="text-xs text-slate-300 pt-1">
                  Full-service Planning, Vasthu, Structural Design, Interiors &amp;
                  Turnkey Execution.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Architectural Engineering Strip */}
        <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HERO_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-start gap-3.5 bg-white/5 backdrop-blur-sm border border-white/10 px-4 py-3.5 rounded-sm"
              >
                <div className="p-2 bg-[#E30613] rounded-sm shrink-0">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">
                    {item.label}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
