"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Target, Eye, Award, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import { COMPANY_INFO } from "@/data/company";

const APPROACH_STEPS = [
  {
    step: "01",
    title: "Survey, Vasthu & Floor Planning",
    detail:
      "Site measurement, land surveying, Vasthu consultation, and functional floor plan optimization.",
  },
  {
    step: "02",
    title: "Architectural & Structural Engineering",
    detail:
      "Detailed architectural drawings, 3D building elevations, and civil engineer-certified structural designs.",
  },
  {
    step: "03",
    title: "Precision Construction & Quality Control",
    detail:
      "Disciplined RCC execution, waterproofing, borewell & site engineering with transparent milestones.",
  },
  {
    step: "04",
    title: "Interiors, Finishing & Handover",
    detail:
      "Custom false ceilings, interior wood works, final inspections, and timely, peaceful handover.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-architectural-grid overflow-hidden"
    >
      {/* Decorative Geometric Red & Navy Corner Accent */}
      <div
        className="hidden md:block absolute top-0 left-0 w-24 h-24 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-[#081C2B]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
        <div
          className="absolute top-0 left-0 w-14 h-14 bg-[#E30613]"
          style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About RC Builders & Constructions"
          title="Engineering-Driven Construction Built Around Quality & Trust"
          subtitle="From plot surveying and Vasthu-aligned architectural planning to turnkey residential and commercial execution in Hyderabad."
        />

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Architectural Photo Collage */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 relative"
          >
            {/* Geometric Navy Frame Backing */}
            <div className="relative p-3 sm:p-4 bg-[#081C2B] rounded-sm shadow-2xl">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-sm">
                <Image
                  src="/images/projects/construction-site.jpg"
                  alt="RC Builders and Constructions Precision Civil Engineering Site"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Floating Inset Card: Architectural Planning */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-6 sm:w-64 bg-white p-2.5 rounded-sm shadow-xl border-t-4 border-[#E30613]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm">
                  <Image
                    src="/images/projects/architectural-planning.jpg"
                    alt="Architectural Blueprints and Structural Models"
                    fill
                    sizes="260px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2 text-xs font-bold text-[#081C2B] uppercase tracking-wider">
                  Blueprint to Reality
                </p>
                <p className="text-[11px] text-slate-500">
                  B.Tech Civil Engineering Supervision
                </p>
              </div>
            </div>

            {/* Brand Stamp Strip */}
            <div className="mt-6 sm:mt-12 inline-flex items-center gap-3 bg-[#F3F5F8] border-l-4 border-[#E30613] px-4 py-3 rounded-sm">
              <CheckCircle2 className="w-5 h-5 text-[#E30613] shrink-0" />
              <p className="text-xs sm:text-sm font-semibold text-[#081C2B]">
                {COMPANY_INFO.name} —{" "}
                <span className="text-slate-600 font-normal">
                  Serving Budwel, Rajendranagar &amp; Greater Hyderabad
                </span>
              </p>
            </div>
          </motion.div>

          {/* Right Narrative: Intro + Vision + Mission + Quality */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-[#081C2B]">
                Your Single-Window Construction &amp; Design Partner
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Headquartered in Budwel, Rajendranagar, Hyderabad,{" "}
                <strong className="text-[#081C2B]">
                  RC Builders and Constructions
                </strong>{" "}
                unites architectural creativity, civil structural expertise, and
                transparent turnkey delivery under one roof. Every project is
                personally guided by{" "}
                <strong className="text-[#081C2B]">
                  Shabad Raju (B.Tech – Civil Engineer)
                </strong>{" "}
                to ensure structural strength, material integrity, and total peace
                of mind for homeowners and commercial investors.
              </p>
            </div>

            {/* Vision & Mission Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-[#081C2B] text-white p-5 rounded-sm border-t-4 border-[#E30613] shadow-md">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Eye className="w-5 h-5 text-[#E30613]" />
                  <h4 className="font-display font-bold text-base uppercase tracking-wider">
                    Our Vision
                  </h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  To be Hyderabad&apos;s most trusted civil construction and
                  architectural brand, admired for durable engineering, modern
                  elevations, and honest client relationships.
                </p>
              </div>

              <div className="bg-[#F3F5F8] text-[#1E293B] p-5 rounded-sm border-t-4 border-[#081C2B] shadow-sm">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Target className="w-5 h-5 text-[#E30613]" />
                  <h4 className="font-display font-bold text-base uppercase tracking-wider text-[#081C2B]">
                    Our Mission
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  To deliver Vasthu-compliant, cost-transparent residential and
                  commercial spaces backed by sound engineering, timely handover,
                  and uncompromising craftsmanship.
                </p>
              </div>
            </div>

            {/* Quality Commitment Box */}
            <div className="bg-white border border-slate-200 p-5 rounded-sm shadow-sm flex items-start gap-4">
              <div className="p-2.5 bg-[#E30613]/10 text-[#E30613] rounded-sm shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold text-base text-[#081C2B]">
                  Uncompromising Quality Commitment
                </h4>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  From accurate land surveying and structural steel checks to
                  waterproofing, false ceilings, and interior wood works, every stage
                  is inspected for durability and refined finishing.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Step Professional Construction Approach */}
        <div className="mt-20">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30613]">
                Methodology
              </p>
              <h3 className="font-display font-bold text-2xl text-[#081C2B] mt-1">
                Our Professional Construction Approach
              </h3>
            </div>
            <span className="h-[2px] flex-1 bg-slate-200 hidden sm:block max-w-md" />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="group bg-white border border-slate-200 hover:border-[#081C2B] p-6 rounded-sm shadow-sm hover:shadow-lg transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-12 h-12 bg-[#F3F5F8] group-hover:bg-[#E30613] transition-colors flex items-start justify-end p-2"
                  style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
                />
                <span className="font-display font-extrabold text-3xl text-[#E30613]">
                  {item.step}
                </span>
                <h4 className="font-display font-bold text-base text-[#081C2B] mt-3">
                  {item.title}
                </h4>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
