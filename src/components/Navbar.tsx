"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Packages", href: "#packages" },
  { label: "Founder", href: "#founder" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Corporate Utility Strip */}
      <div className="bg-[#081C2B] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-200 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#E30613] shrink-0" />
            <span className="truncate">
              Sri Krishna Colony, Budwel, Rajendranagar, Hyderabad – 500030
            </span>
          </div>

          <div className="hidden md:flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E30613] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E30613]" />
              {COMPANY_INFO.contacts.primaryPhone}
            </a>
            <span className="text-white/25">|</span>
            <a
              href={`tel:${COMPANY_INFO.contacts.secondaryPhoneHref}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E30613] transition-colors font-medium"
            >
              <Phone className="w-3.5 h-3.5 text-[#E30613]" />
              {COMPANY_INFO.contacts.secondaryPhone}
            </a>
            <span className="text-white/25">|</span>
            <a
              href={`mailto:${COMPANY_INFO.contacts.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E30613] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E30613]" />
              {COMPANY_INFO.contacts.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg border-slate-200/80"
            : "bg-white border-slate-200"
        }`}
      >
        {/* Subtle top geometric red/navy stripe */}
        <div className="h-[3px] w-full flex">
          <div className="w-1/3 bg-[#E30613]" />
          <div className="w-2/3 bg-[#081C2B]" />
        </div>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Original Brand Logo + Wordmark */}
          <Link href="#home" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-[#081C2B]/15 group-hover:ring-[#E30613] transition-all shadow-sm bg-[#081C2B]">
              <Image
                src={COMPANY_INFO.logoPath}
                alt="RC Builders and Constructions Official Logo"
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-sm sm:text-base lg:text-lg tracking-tight text-[#081C2B] leading-tight">
                RC BUILDERS <span className="text-[#E30613]">&amp;</span> CONSTRUCTIONS
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-slate-500 tracking-wide">
                {COMPANY_INFO.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-semibold text-[#1E293B] hover:text-[#E30613] transition-colors py-1 group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#E30613] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
                "Hello RC Builders and Constructions, I would like to enquire about a construction project."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#081C2B] border border-[#081C2B]/25 hover:border-[#081C2B] hover:bg-slate-50 rounded-sm transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#E30613]" />
              WhatsApp
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#E30613] hover:bg-[#B9040F] text-white rounded-sm shadow-md shadow-[#E30613]/20 transition-all"
            >
              Get In Touch
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2 rounded-sm border border-slate-200 text-[#081C2B] hover:bg-slate-100"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl">
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-sm font-semibold text-[#081C2B] hover:bg-slate-50 hover:text-[#E30613] rounded-sm border-l-2 border-transparent hover:border-[#E30613] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 mt-3 border-t border-slate-200 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#081C2B] text-white text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  <Phone className="w-4 h-4 text-[#E30613]" />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 bg-[#E30613] text-white text-xs font-bold uppercase tracking-wider rounded-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
