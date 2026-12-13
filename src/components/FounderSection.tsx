"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Quote, Phone, MessageCircle, Award } from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import { COMPANY_INFO } from "@/data/company";

export function FounderSection() {
  return (
    <section
      id="founder"
      className="relative py-20 lg:py-28 bg-white bg-architectural-grid overflow-hidden"
    >
      {/* Subtle Diagonal Navy/Red Geometric Accent on Top Right */}
      <div
        className="hidden md:block absolute top-0 right-0 w-40 h-40 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="w-full h-full bg-[#081C2B]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
        <div
          className="absolute top-0 right-0 w-24 h-24 bg-[#E30613]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Leadership & Engineering"
          title="Meet Our Founder & Managing Director"
          subtitle="Direct civil engineering leadership ensuring structural safety, ethical execution, and complete peace of mind on every build."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="bg-[#081C2B] text-white rounded-sm shadow-2xl overflow-hidden border-t-4 border-[#E30613]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Portrait Column */}
            <div className="lg:col-span-5 relative bg-[#05131E] p-6 sm:p-8 flex flex-col items-center justify-center">
              {/* Geometric Frame Backdrop */}
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-2 bg-gradient-to-br from-[#E30613] via-white/30 to-[#0C293F] rounded-sm" />
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-[#0C293F] border-2 border-white">
                  <Image
                    src={COMPANY_INFO.founder.photoPath}
                    alt={`${COMPANY_INFO.founder.displayName} - ${COMPANY_INFO.founder.designation}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 380px"
                    className="object-cover object-top"
                  />
                </div>

                {/* Official Badge Stamp */}
                <div className="mt-4 bg-white text-[#081C2B] p-4 rounded-sm shadow-lg border-l-4 border-[#E30613]">
                  <h3 className="font-display font-extrabold text-xl tracking-tight text-[#081C2B]">
                    {COMPANY_INFO.founder.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#E30613] mt-0.5">
                    {COMPANY_INFO.founder.designation}
                  </p>
                  <div className="mt-2 pt-2 border-t border-slate-200 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <GraduationCap className="w-4 h-4 text-[#E30613] shrink-0" />
                    <span>{COMPANY_INFO.founder.qualification}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Leadership Message Column */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6 relative">
              {/* Subtle Watermark Logo */}
              <div className="flex items-center gap-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden ring-2 ring-[#E30613] shrink-0 bg-[#081C2B]">
                  <Image
                    src={COMPANY_INFO.logoPath}
                    alt="RC Builders Logo"
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-xs text-slate-300">
                    {COMPANY_INFO.tagline}
                  </p>
                </div>
              </div>

              <div className="relative">
                <Quote className="w-10 h-10 text-[#E30613]/40 mb-3" />
                <blockquote className="font-display text-xl sm:text-2xl font-bold leading-snug text-white">
                  &ldquo;A home or commercial landmark is a lifetime investment.
                  When sound civil engineering meets honest execution, our
                  clients gain lasting quality, trust, and true peace of mind.&rdquo;
                </blockquote>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                <p>
                  As Founder &amp; Managing Director of{" "}
                  <strong className="text-white">
                    RC Builders and Constructions
                  </strong>
                  , <strong className="text-white">Shabad Raju</strong> brings
                  formal{" "}
                  <strong className="text-white">
                    B.Tech – Civil Engineering
                  </strong>{" "}
                  expertise directly to every client consultation, blueprint
                  review, and active construction site.
                </p>
                <p>
                  From accurate land surveying, Vasthu-harmonious floor plans,
                  and structural engineering designs to disciplined execution and
                  refined interior wood works, his hands-on leadership ensures
                  transparent pricing and dependable workmanship across Budwel,
                  Rajendranagar, and Greater Hyderabad.
                </p>
              </div>

              {/* Qualification & Direct Connect */}
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-200">
                  <Award className="w-4 h-4 text-[#E30613]" />
                  <span>Direct Civil Engineer Site Oversight</span>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-[#081C2B] hover:bg-slate-100 text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E30613]" />
                    {COMPANY_INFO.contacts.primaryPhone}
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
                      "Hello Shabad Raju Sir, I would like to schedule a consultation with RC Builders and Constructions."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Consult on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
