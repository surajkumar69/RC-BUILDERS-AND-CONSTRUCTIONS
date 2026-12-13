import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  dark = false,
  align = "center",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  return (
    <div
      className={`max-w-3xl ${
        isCenter ? "mx-auto text-center" : "text-left"
      } mb-12 md:mb-16`}
    >
      <div
        className={`inline-flex items-center gap-3 mb-4 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-[3px] w-7 bg-[#E30613]" />
        <span
          className={`text-xs font-bold tracking-[0.22em] uppercase font-display ${
            dark ? "text-[#E30613]" : "text-[#E30613]"
          }`}
        >
          {eyebrow}
        </span>
        <span
          className={`h-[3px] w-7 ${
            dark ? "bg-white/30" : "bg-[#081C2B]"
          }`}
        />
      </div>

      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15] font-display ${
          dark ? "text-white" : "text-[#081C2B]"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function DiagonalSectionDivider({
  topColor = "#FFFFFF",
  bottomColor = "#081C2B",
  accentColor = "#E30613",
  flip = false,
}: {
  topColor?: string;
  bottomColor?: string;
  accentColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="relative w-full h-12 sm:h-16 overflow-hidden pointer-events-none select-none"
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className={`w-full h-full block ${flip ? "scale-x-[-1]" : ""}`}
      >
        <polygon points="0,80 1440,12 1440,80" fill={bottomColor} />
        <polygon points="0,80 1440,12 1440,22 0,80" fill={accentColor} />
      </svg>
    </div>
  );
}
