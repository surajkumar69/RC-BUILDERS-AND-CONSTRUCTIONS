"use client";

import React from "react";
import { MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export function FloatingActions() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`tel:${COMPANY_INFO.contacts.primaryPhoneHref}`}
        aria-label="Call RC Builders and Constructions"
        className="w-12 h-12 rounded-full bg-[#081C2B] hover:bg-[#133956] text-white border-2 border-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={`https://wa.me/${COMPANY_INFO.contacts.whatsappNumber}?text=${encodeURIComponent(
          "Hello RC Builders and Constructions, I would like to enquire about building construction."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp RC Builders and Constructions"
        className="w-12 h-12 rounded-full bg-[#E30613] hover:bg-[#B9040F] text-white border-2 border-white shadow-xl flex items-center justify-center transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}
