"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import TextReveal from "@/components/TextReveal";
import ProjectCard from "@/components/ProjectCard";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticButton from "@/components/MagneticButton";
import PageTransition from "@/components/PageTransition";

const categories = ["All", "Print", "Design", "Web"];

const projects = [
  { title: "Luxury Resort Branding", category: "Design", image: "/images/design-work.png" },
  { title: "Premium Business Cards", category: "Print", image: "/images/print-work.png" },
  { title: "E-Commerce Platform", category: "Web", image: "/images/web-work.png" },
  { title: "Restaurant Menu Suite", category: "Print", image: "/images/print-work.png" },
  { title: "Tech Startup Identity", category: "Design", image: "/images/design-work.png" },
  { title: "Portfolio Web App", category: "Web", image: "/images/web-work.png" },
  { title: "Annual Report Design", category: "Print", image: "/images/print-work.png" },
  { title: "Fashion Brand System", category: "Design", image: "/images/design-work.png" },
  { title: "SaaS Dashboard", category: "Web", image: "/images/web-work.png" },
];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="flex min-h-[60vh] items-end pb-16 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <ScrollReveal>
            <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">Portfolio</p>
          </ScrollReveal>
          <TextReveal
            as="h1"
            className="text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-offwhite"
          >
            Selected Work
          </TextReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-offwhite/60">
              A curated collection of print, design, and web projects that showcase bold creativity
              and meticulous execution.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="border-y border-offwhite/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap gap-2 px-6 py-6 md:px-12">
          {categories.map((cat) => (
            <MagneticButton key={cat}>
              <button
                onClick={() => setActiveFilter(cat)}
                className={`rounded-full px-6 py-2 text-sm tracking-widest uppercase transition-all ${
                  activeFilter === cat
                    ? "bg-blue text-offwhite"
                    : "border border-offwhite/20 text-offwhite/60 hover:border-blue hover:text-blue"
                }`}
              >
                {cat}
              </button>
            </MagneticButton>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  category={project.category}
                  image={project.image}
                  index={i}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-offwhite/10 py-24">
        <div className="mx-auto max-w-[1400px] px-6 text-center md:px-12">
          <TextReveal as="h2" className="text-[clamp(2rem,5vw,4rem)] leading-[1] text-offwhite">
            Have a project in mind?
          </TextReveal>
          <ScrollReveal delay={0.3} className="mt-8">
            <MagneticButton className="inline-block">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-blue px-10 py-4 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:bg-magenta"
              >
                Let&apos;s Talk
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
