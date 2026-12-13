"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2, X, MapPin } from "lucide-react";
import { SectionHeader } from "./GeometricDecor";
import { PROJECT_SHOWCASE, type ProjectShowcaseItem } from "@/data/company";

const PROJECT_FILTERS = [
  "All",
  "Luxury Villas",
  "Contemporary Homes",
  "Commercial",
  "Interiors",
  "Engineering & Planning",
] as const;

export function ProjectsSection() {
  const [selectedFilter, setSelectedFilter] =
    useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<ProjectShowcaseItem | null>(
    null
  );

  const visibleProjects =
    selectedFilter === "All"
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((p) => p.category === selectedFilter);

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 bg-white bg-architectural-grid overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Architectural & Construction Portfolio"
          title="Our Projects & Design Capabilities"
          subtitle="Explore our contemporary luxury villas, independent duplex residences, commercial spaces, refined interiors, and disciplined civil engineering."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {PROJECT_FILTERS.map((filter) => {
            const active = selectedFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  active
                    ? "bg-[#081C2B] text-white shadow-md border border-[#081C2B]"
                    : "bg-[#F3F5F8] text-[#1E293B] border border-slate-200 hover:border-[#E30613] hover:text-[#E30613]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`group bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col ${
                selectedFilter === "All" && idx === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#081C2B] ${
                  selectedFilter === "All" && idx === 0
                    ? "aspect-[16/9]"
                    : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={project.imagePath}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Diagonal Badge Overlay */}
                <div className="absolute top-3 left-3 bg-[#081C2B]/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-sm border-l-4 border-[#E30613]">
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {project.category}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxItem(project)}
                  aria-label={`Inspect ${project.title}`}
                  className="absolute bottom-3 right-3 p-2.5 bg-white/95 hover:bg-[#E30613] text-[#081C2B] hover:text-white rounded-sm shadow-md opacity-90 group-hover:opacity-100 transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E30613] mb-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.locationTag}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#081C2B]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-1.5">
                  {project.scopeTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-[#F3F5F8] text-[#081C2B] text-[11px] font-semibold rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-[#05131E]/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white max-w-4xl w-full rounded-sm overflow-hidden shadow-2xl border-t-4 border-[#E30613]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#081C2B]">
              <Image
                src={lightboxItem.imagePath}
                alt={lightboxItem.title}
                fill
                sizes="900px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 p-2 bg-[#081C2B]/90 hover:bg-[#E30613] text-white rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#E30613]">
                  {lightboxItem.category} • {lightboxItem.locationTag}
                </p>
                <h3 className="font-display font-bold text-2xl text-[#081C2B] mt-1">
                  {lightboxItem.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  {lightboxItem.description}
                </p>
              </div>
              <a
                href="#contact"
                onClick={() => setLightboxItem(null)}
                className="shrink-0 px-5 py-3 bg-[#E30613] hover:bg-[#B9040F] text-white text-xs font-bold uppercase tracking-wider rounded-sm text-center"
              >
                Request Similar Design
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
