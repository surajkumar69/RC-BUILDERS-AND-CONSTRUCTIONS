"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import {
  COMPANY_INFO,
  CONSTRUCTION_PACKAGES,
  SPECIALIZED_SERVICES,
} from "@/data/company";

export function ContactSection() {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Silver Package (₹1,999 / sq.ft onwards)",
    plotArea: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappFormattedMessage = `Hello RC Builders and Constructions,%0A%0A*Name:* ${encodeURIComponent(
    formState.name || "Prospective Client"
  )}%0A*Phone:* ${encodeURIComponent(
    formState.phone || "Not provided"
  )}%0A*Email:* ${encodeURIComponent(
    formState.email || "Not provided"
  )}%0A*Service / Package:* ${encodeURIComponent(
    formState.interest
  )}%0A*Approx. Area:* ${encodeURIComponent(
    formState.plotArea || "To be discussed"
  )}%0A*Requirement:* ${encodeURIComponent(
    formState.message || "Please contact me regarding my project."
  )}`;

  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 bg-architectural-grey overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Start Your Construction Journey With Us"
          subtitle="Visit our Budwel office, call our civil engineering desk, or send your project requirements directly via WhatsApp or our enquiry form."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Verified Contact Card + Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-[#081C2B] text-white p-7 sm:p-8 rounded-sm shadow-xl border-t-4 border-[#E30613] space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E30613]">
                  Official Contact Desk
                </p>
                <h3 className="font-display font-bold text-2xl mt-1">
                  {COMPANY_INFO.name}
                </h3>
                <p className="text-xs text-slate-300 mt-1">
                  {COMPANY_INFO.tagline}
                </p>
              </div>

              <div className="space-y-5 pt-2">
                {/* Phones */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#E30613] rounded-sm shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Phone Numbers
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <a
                        href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
                        className="font-display font-bold text-base text-white hover:text-[#E30613] transition-colors"
                      >
                        +91 {COMPANY_INFO.contacts.primaryPhone}
                      </a>
                      <a
                        href={`tel:${COMPANY_INFO.contacts.secondaryPhoneHref}`}
                        className="font-display font-bold text-base text-white hover:text-[#E30613] transition-colors"
                      >
                        +91 {COMPANY_INFO.contacts.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#E30613] rounded-sm shrink-0">
                    <Mail className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Email Address
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.contacts.email}`}
                      className="font-semibold text-sm sm:text-base text-white hover:text-[#E30613] transition-colors break-all"
                    >
                      {COMPANY_INFO.contacts.email}
                    </a>
                  </div>
                </div>

                {/* Office Address */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 bg-[#E30613] rounded-sm shrink-0">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Office Address
                    </p>
                    <p className="text-sm text-slate-200 leading-relaxed mt-1">
                      {COMPANY_INFO.contacts.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp + Google Maps Action Row */}
              <div className="pt-4 border-t border-white/15 grid sm:grid-cols-2 gap-3">
                <a
                  href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
                    "Hello RC Builders and Constructions, I would like to discuss a construction / planning enquiry."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <a
                  href={COMPANY_INFO.contacts.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-white/10 hover:bg-white hover:text-[#081C2B] text-white text-xs font-bold uppercase tracking-wider rounded-sm border border-white/20 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Google Maps
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="relative z-0 isolate bg-white p-2 rounded-sm border border-slate-200 shadow-md overflow-hidden">
              <div className="relative w-full h-56 sm:h-64 rounded-sm overflow-hidden bg-slate-100 isolate">
                <iframe
                  title="RC Builders and Constructions — Budwel, Rajendranagar, Hyderabad Location"
                  src={COMPANY_INFO.contacts.mapEmbedUrl}
                  className="relative z-0 w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="px-2 py-2 flex items-center justify-between text-xs text-slate-600">
                <span className="font-semibold text-[#081C2B]">
                  Near Sri Krishna Temple, Budwel, Rajendranagar
                </span>
                <a
                  href={COMPANY_INFO.contacts.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#E30613] hover:underline"
                >
                  Directions →
                </a>
              </div>
            </div>
          </div>

          {/* Right Professional Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-sm shadow-xl border border-slate-200 overflow-hidden flex flex-col">
            <div className="bg-[#081C2B] px-7 py-5 border-b-4 border-[#E30613] flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-xl text-white">
                  Request a Free Site Visit &amp; Quote
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  Share your plot details or service needs — our team will
                  respond promptly.
                </p>
              </div>
            </div>

            {submitted ? (
              <div className="p-8 sm:p-12 flex-1 flex flex-col items-center justify-center text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[#E30613]/10 text-[#E30613] flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-display font-extrabold text-2xl text-[#081C2B]">
                  Thank You, {formState.name || "Valued Client"}!
                </h4>
                <p className="text-sm sm:text-base text-slate-600 max-w-md">
                  Your enquiry for{" "}
                  <strong className="text-[#081C2B]">
                    {formState.interest}
                  </strong>{" "}
                  is ready. For the fastest response from{" "}
                  <strong className="text-[#081C2B]">Shabad Raju</strong>&apos;s
                  desk, send this pre-filled enquiry directly on WhatsApp or
                  Email below:
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${whatsappFormattedMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send on WhatsApp Now
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.contacts.email}?subject=${encodeURIComponent(
                      `Project Enquiry: ${formState.interest} - ${formState.name}`
                    )}&body=${encodeURIComponent(
                      `Name: ${formState.name}\nPhone: ${formState.phone}\nEmail: ${formState.email}\nService/Package: ${formState.interest}\nApprox. Area: ${formState.plotArea}\n\nDetails:\n${formState.message}`
                    )}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#081C2B] hover:bg-[#133956] text-white text-xs font-bold uppercase tracking-wider rounded-sm"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-slate-500 hover:text-[#E30613] underline pt-2 cursor-pointer"
                >
                  Edit Enquiry Details
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formState.name}
                        onChange={(e) =>
                          setFormState({ ...formState, name: e.target.value })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        placeholder="e.g. 98480 XXXXX"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613]"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-area"
                        className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                      >
                        Plot Size / Built-up Area
                      </label>
                      <input
                        id="contact-area"
                        type="text"
                        placeholder="e.g. 200 Sq.Yds or 2,400 Sq.Ft"
                        value={formState.plotArea}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            plotArea: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                    >
                      Select Package or Service *
                    </label>
                    <select
                      id="contact-interest"
                      value={formState.interest}
                      onChange={(e) =>
                        setFormState({ ...formState, interest: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613]"
                    >
                      <optgroup label="Turnkey Construction Packages">
                        {CONSTRUCTION_PACKAGES.map((pkg) => (
                          <option
                            key={pkg.id}
                            value={`${pkg.name} (${pkg.priceLabel} / sq.ft)`}
                          >
                            {pkg.name} ({pkg.priceLabel} / sq.ft)
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Consultant & Execution Services">
                        {SPECIALIZED_SERVICES.map((srv) => (
                          <option key={srv.name} value={srv.name}>
                            {srv.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-[#081C2B] mb-1.5"
                    >
                      Project Location &amp; Requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell us about your plot location (e.g. Budwel, Rajendranagar, Hyderabad), number of floors, or specific consultation needs..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full px-4 py-3 text-sm bg-[#F3F5F8] border border-slate-200 rounded-sm focus:outline-none focus:bg-white focus:border-[#E30613] resize-none"
                    />
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">
                    Direct engineering desk response •{" "}
                    <strong className="text-[#081C2B]">
                      +91 {COMPANY_INFO.contacts.primaryPhone}
                    </strong>
                  </p>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm shadow-lg shadow-[#E30613]/20 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
