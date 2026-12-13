import React from "react";
import Image from "next/image";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import {
  COMPANY_INFO,
  CONSTRUCTION_PACKAGES,
  SPECIALIZED_SERVICES,
} from "@/data/company";

export function Footer() {
  return (
    <footer className="bg-[#05131E] text-white relative overflow-hidden">
      {/* Brochure Diagonal Tri-Color Top Bar */}
      <div className="h-2 w-full flex">
        <div className="w-1/2 bg-[#E30613]" />
        <div className="w-1/4 bg-white" />
        <div className="w-1/4 bg-[#0C293F]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="relative w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#E30613] shrink-0 bg-[#081C2B]">
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt="RC Builders and Constructions Logo"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-lg leading-tight">
                  {COMPANY_INFO.name}
                </h2>
                <p className="text-xs text-[#C5A059] font-semibold mt-0.5">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">
              Led by{" "}
              <strong className="text-white">
                {COMPANY_INFO.founder.displayName} (
                {COMPANY_INFO.founder.qualification})
              </strong>
              , delivering turnkey residential &amp; commercial construction,
              architectural planning, Vasthu consultation, and custom interiors.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Us
              </a>
              <a
                href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white hover:text-[#081C2B] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#E30613]" />
                Call Desk
              </a>
            </div>
          </div>

          {/* Quick Links & Packages */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white border-b border-white/15 pb-2">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#home" className="hover:text-[#E30613] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#E30613] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-[#E30613] transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="hover:text-[#E30613] transition-colors"
                >
                  Our Projects
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  className="hover:text-[#E30613] transition-colors"
                >
                  Packages &amp; Pricing
                </a>
              </li>
              <li>
                <a
                  href="#founder"
                  className="hover:text-[#E30613] transition-colors"
                >
                  Founder Profile
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-[#E30613] transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services & Packages Summary */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white border-b border-white/15 pb-2">
              Packages &amp; Services
            </h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {CONSTRUCTION_PACKAGES.map((pkg) => (
                <li
                  key={pkg.id}
                  className="flex items-center justify-between bg-white/5 px-3 py-1.5 rounded-sm"
                >
                  <span className="font-semibold text-white">{pkg.name}</span>
                  <span className="font-bold text-[#E30613]">
                    {pkg.priceLabel} / sq.ft
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              {SPECIALIZED_SERVICES.slice(0, 7)
                .map((s) => s.name)
                .join(" • ")}{" "}
              &amp; more.
            </p>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white border-b border-white/15 pb-2">
              Office &amp; Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E30613] shrink-0 mt-1" />
                <span className="text-xs leading-relaxed">
                  {COMPANY_INFO.contacts.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E30613] shrink-0" />
                <div className="text-xs space-x-2">
                  <a
                    href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                    className="hover:text-white font-semibold"
                  >
                    +91 {COMPANY_INFO.contacts.primaryPhone}
                  </a>
                  <span>/</span>
                  <a
                    href={`tel:${COMPANY_INFO.contacts.secondaryPhoneHref}`}
                    className="hover:text-white font-semibold"
                  >
                    +91 {COMPANY_INFO.contacts.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E30613] shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.contacts.email}`}
                  className="text-xs hover:text-white break-all"
                >
                  {COMPANY_INFO.contacts.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            Founder &amp; MD:{" "}
            <span className="text-slate-200 font-semibold">
              {COMPANY_INFO.founder.displayName} (
              {COMPANY_INFO.founder.qualification})
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
