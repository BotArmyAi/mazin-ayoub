"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "@/components/TextReveal";
import ProjectCard from "@/components/ProjectCard";
import MagneticButton from "@/components/MagneticButton";
import ScrollReveal from "@/components/ScrollReveal";
import ParallaxSection from "@/components/ParallaxSection";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Print Brokerage",
    description:
      "Sourcing premium print materials, managing vendors, and ensuring flawless quality from concept to delivery.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Graphic Design",
    description:
      "Brand identities, print collateral, and digital assets that command attention and tell your story.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Custom websites, e-commerce platforms, and web applications built with cutting-edge technology.",
    icon: "△",
  },
];

const featuredProjects = [
  {
    title: "Luxury Brand Identity",
    category: "Graphic Design",
    image: "/images/design-work.png",
  },
  {
    title: "Premium Print Campaign",
    category: "Print Brokerage",
    image: "/images/print-work.png",
  },
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    image: "/images/web-work.png",
  },
  {
    title: "Creative Direction",
    category: "Graphic Design",
    image: "/images/design-work.png",
  },
];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  useEffect(() => {
    // Marquee animation
    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 20,
        repeat: -1,
        ease: "none",
      });
    }

    // Horizontal line animation on services
    gsap.utils.toArray<HTMLElement>(".service-line").forEach((line) => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: line,
            start: "top 80%",
          },
        }
      );
    });
  }, []);

  return (
    <PageTransition>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section ref={heroRef} className="relative flex min-h-screen items-center overflow-hidden">
        {/* Background image with parallax */}
        <motion.div className="absolute inset-0" style={{ y: heroY, scale: heroScale }}>
          <Image
            src="/images/hero-bg.png"
            alt=""
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-jet/60 via-jet/40 to-jet" />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pt-32 md:px-12"
        >
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8, duration: 0.6 }}
            className="mb-6 text-sm tracking-[0.3em] uppercase text-blue"
          >
            Print Broker • Graphic Designer • Web Developer
          </motion.p>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 2, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="text-[clamp(3rem,12vw,12rem)] leading-[0.9] tracking-tight text-offwhite"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              MAZIN
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ delay: 2.15, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
              className="text-[clamp(3rem,12vw,12rem)] leading-[0.9] tracking-tight"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              <span className="text-gradient">AYOUB</span>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.6, duration: 0.6 }}
            className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center"
          >
            <MagneticButton>
              <Link
                href="/work"
                className="inline-flex items-center gap-3 rounded-full bg-blue px-8 py-4 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:bg-magenta"
              >
                View My Work
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-offwhite/20 px-8 py-4 text-sm tracking-widest uppercase text-offwhite transition-all hover:border-blue hover:text-blue"
              >
                Get In Touch
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.2 }}
            className="absolute bottom-12 left-6 flex items-center gap-3 md:left-12"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="flex h-12 w-6 items-start justify-center rounded-full border border-offwhite/30 p-1.5"
            >
              <motion.div className="h-2 w-1 rounded-full bg-blue" />
            </motion.div>
            <span className="text-xs tracking-widest uppercase text-offwhite/40">Scroll</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════════════ MARQUEE ═══════════════════════ */}
      <section className="overflow-hidden border-y border-offwhite/10 py-6">
        <div className="flex whitespace-nowrap" ref={marqueeRef}>
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="mx-8 text-[clamp(2rem,5vw,5rem)] uppercase text-offwhite/10"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              Print Brokerage &nbsp;◈&nbsp; Graphic Design &nbsp;◇&nbsp; Web Development &nbsp;△&nbsp;
              Creative Direction &nbsp;●&nbsp;
            </span>
          ))}
        </div>
      </section>

      {/* ═══════════════════════ SERVICES ═══════════════════════ */}
      <section className="py-24 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-16 flex flex-col gap-4 md:mb-24 md:flex-row md:items-end md:justify-between">
            <div>
              <ScrollReveal>
                <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">What I Do</p>
              </ScrollReveal>
              <TextReveal
                as="h2"
                className="text-[clamp(2.5rem,6vw,5rem)] leading-[1] text-offwhite"
              >
                Services that make an impact
              </TextReveal>
            </div>
            <ScrollReveal delay={0.3}>
              <p className="max-w-md text-lg leading-relaxed text-offwhite/60">
                From print to pixels, I bring ideas to life with precision, creativity, and
                relentless attention to detail.
              </p>
            </ScrollReveal>
          </div>

          <div className="space-y-0">
            {services.map((service, i) => (
              <ScrollReveal key={service.number} delay={i * 0.1}>
                <div className="group">
                  <div className="service-line h-px w-full origin-left bg-offwhite/10" />
                  <div className="flex flex-col gap-6 py-10 transition-all duration-500 md:flex-row md:items-center md:gap-12 md:py-14">
                    <span
                      className="text-6xl text-offwhite/10 transition-colors duration-500 group-hover:text-blue md:text-8xl"
                      style={{ fontFamily: "var(--font-bebas)" }}
                    >
                      {service.icon}
                    </span>
                    <div className="flex-1">
                      <h3
                        className="mb-3 text-3xl text-offwhite transition-colors duration-500 group-hover:text-blue md:text-5xl"
                        style={{ fontFamily: "var(--font-bebas)" }}
                      >
                        {service.title}
                      </h3>
                      <p className="max-w-lg text-offwhite/50 transition-colors duration-500 group-hover:text-offwhite/70">
                        {service.description}
                      </p>
                    </div>
                    <span className="text-sm tracking-widest text-offwhite/20">{service.number}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
            <div className="service-line h-px w-full origin-left bg-offwhite/10" />
          </div>

          <ScrollReveal delay={0.4} className="mt-12 text-center">
            <MagneticButton className="inline-block">
              <Link
                href="/services"
                className="inline-flex items-center gap-3 text-sm tracking-widest uppercase text-blue transition-colors hover:text-magenta"
              >
                Explore All Services
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12H19M12 5l7 7-7 7" />
                </svg>
              </Link>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══════════════════════ FEATURED WORK ═══════════════════════ */}
      <ParallaxSection speed={0.2} className="bg-offwhite/[0.02] py-24 md:py-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-16 md:mb-24">
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] uppercase text-magenta">Portfolio</p>
            </ScrollReveal>
            <TextReveal
              as="h2"
              className="text-[clamp(2.5rem,6vw,5rem)] leading-[1] text-offwhite"
            >
              Featured work
            </TextReveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {featuredProjects.map((project, i) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                category={project.category}
                image={project.image}
                index={i}
              />
            ))}
          </div>

          <ScrollReveal delay={0.3} className="mt-16 text-center">
            <MagneticButton className="inline-block">
              <Link
                href="/work"
                className="inline-flex items-center gap-3 rounded-full border border-offwhite/20 px-10 py-4 text-sm tracking-widest uppercase text-offwhite transition-all hover:border-magenta hover:text-magenta"
              >
                View All Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </Link>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </ParallaxSection>

      {/* ═══════════════════════ STATS ═══════════════════════ */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { number: "150+", label: "Projects Completed" },
              { number: "50+", label: "Happy Clients" },
              { number: "8+", label: "Years Experience" },
              { number: "3", label: "Core Services" },
            ].map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <p
                    className="text-gradient text-[clamp(2.5rem,5vw,5rem)] leading-none"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {stat.number}
                  </p>
                  <p className="mt-2 text-sm tracking-widest uppercase text-offwhite/40">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ CTA ═══════════════════════ */}
      <section className="relative overflow-hidden py-24 md:py-40">
        <div className="absolute inset-0 bg-gradient-to-r from-blue/10 to-magenta/10" />
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 text-center md:px-12">
          <ScrollReveal>
            <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">Ready?</p>
          </ScrollReveal>
          <TextReveal
            as="h2"
            className="mx-auto max-w-4xl text-[clamp(2.5rem,7vw,7rem)] leading-[0.95] text-offwhite"
          >
            Let&apos;s build something extraordinary together
          </TextReveal>
          <ScrollReveal delay={0.4} className="mt-12">
            <MagneticButton className="inline-block">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue to-magenta px-12 py-5 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:shadow-[0_0_40px_rgba(0,102,255,0.3)]"
              >
                Start a Project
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
