"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "@/components/TextReveal";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticButton from "@/components/MagneticButton";
import ParallaxSection from "@/components/ParallaxSection";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { category: "Design", items: ["Adobe Creative Suite", "Figma", "Brand Strategy", "Typography", "Color Theory"] },
  { category: "Print", items: ["Offset Printing", "Digital Printing", "Large Format", "Packaging", "Quality Control"] },
  { category: "Development", items: ["React / Next.js", "TypeScript", "Node.js", "E-Commerce", "CMS Integration"] },
];

const timeline = [
  { year: "2016", title: "Started Freelancing", desc: "Began my journey as a freelance graphic designer." },
  { year: "2018", title: "Print Brokerage", desc: "Expanded into print brokerage, bridging design and production." },
  { year: "2020", title: "Web Development", desc: "Added web development to offer full-spectrum creative services." },
  { year: "2022", title: "Agency Partnerships", desc: "Started collaborating with agencies on large-scale projects." },
  { year: "2024", title: "Creative Studio", desc: "Evolved into a full-service creative consultancy." },
];

export default function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!timelineRef.current) return;
    const items = timelineRef.current.querySelectorAll(".timeline-item");
    items.forEach((item) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 75%",
          },
        }
      );
    });

    // Animate the timeline line
    const line = timelineRef.current.querySelector(".timeline-line-fill");
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timelineRef.current,
            start: "top 60%",
            end: "bottom 40%",
            scrub: 1,
          },
        }
      );
    }
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="flex min-h-[60vh] items-end pb-16 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <ScrollReveal>
            <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">About</p>
          </ScrollReveal>
          <TextReveal
            as="h1"
            className="text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-offwhite"
          >
            The Person Behind the Pixels
          </TextReveal>
        </div>
      </section>

      {/* Bio Section */}
      <section className="border-t border-offwhite/10 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-5 md:gap-16">
            {/* Photo */}
            <ScrollReveal className="md:col-span-2">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <Image
                  src="/images/about-creative.png"
                  alt="Mazin Ayoub"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-jet/60 to-transparent" />
              </div>
            </ScrollReveal>

            {/* Bio */}
            <div className="md:col-span-3">
              <ScrollReveal>
                <h2
                  className="mb-8 text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] text-offwhite"
                  style={{ fontFamily: "var(--font-bebas)" }}
                >
                  I&apos;M MAZIN AYOUB —<br />
                  <span className="text-gradient">CREATIVE BY NATURE,</span><br />
                  PRECISE BY PRACTICE.
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <p className="mb-6 text-lg leading-relaxed text-offwhite/70">
                  I&apos;m a multi-disciplinary creative professional who thrives at the intersection of
                  print, design, and technology. With over 8 years of experience, I&apos;ve helped brands
                  of all sizes transform their visual presence from forgettable to unforgettable.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.25}>
                <p className="mb-6 text-lg leading-relaxed text-offwhite/70">
                  My unique edge? I don&apos;t just design — I understand the entire production pipeline.
                  From the first sketch to the final printed piece or deployed website, I ensure every
                  detail is intentional and every pixel (or dot) is perfect.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={0.35}>
                <p className="text-lg leading-relaxed text-offwhite/70">
                  When I&apos;m not pushing creative boundaries, you&apos;ll find me exploring new design trends,
                  experimenting with emerging web technologies, or hunting for the perfect espresso.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.45} className="mt-10">
                <MagneticButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 rounded-full bg-blue px-8 py-4 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:bg-magenta"
                  >
                    Work With Me
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </Link>
                </MagneticButton>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <ParallaxSection speed={0.15} className="border-t border-offwhite/10 bg-offwhite/[0.02] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-16">
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] uppercase text-magenta">Expertise</p>
            </ScrollReveal>
            <TextReveal as="h2" className="text-[clamp(2rem,5vw,4rem)] leading-[1] text-offwhite">
              Skills & Tools
            </TextReveal>
          </div>

          <div className="grid gap-12 md:grid-cols-3">
            {skills.map((group, i) => (
              <ScrollReveal key={group.category} delay={i * 0.15}>
                <h3
                  className="mb-6 text-2xl text-blue"
                  style={{ fontFamily: "var(--font-bebas)" }}
                >
                  {group.category}
                </h3>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-offwhite/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-blue" />
                      {item}
                    </li>
                  ))}
                </ul>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* Timeline */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-16">
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">Journey</p>
            </ScrollReveal>
            <TextReveal as="h2" className="text-[clamp(2rem,5vw,4rem)] leading-[1] text-offwhite">
              My Timeline
            </TextReveal>
          </div>

          <div ref={timelineRef} className="relative ml-4 md:ml-8">
            {/* Timeline line */}
            <div className="absolute top-0 left-0 h-full w-px bg-offwhite/10">
              <div className="timeline-line-fill h-full w-full origin-top bg-gradient-to-b from-blue to-magenta" />
            </div>

            <div className="space-y-16">
              {timeline.map((item) => (
                <div key={item.year} className="timeline-item relative pl-12">
                  <div className="absolute left-[-5px] top-2 h-3 w-3 rounded-full border-2 border-blue bg-jet" />
                  <span
                    className="text-3xl text-blue md:text-4xl"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {item.year}
                  </span>
                  <h3
                    className="mt-2 text-2xl text-offwhite md:text-3xl"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-2 text-offwhite/50">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-offwhite/10 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Bold Creativity", desc: "Safe design is forgettable design. I push boundaries while staying true to your brand." },
              { title: "Obsessive Detail", desc: "The magic is in the details. Every kerning pair, every color value, every interaction matters." },
              { title: "Client Partnership", desc: "Your project is my project. I work alongside you as a creative partner, not just a vendor." },
            ].map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="rounded-xl border border-offwhite/10 p-8 transition-colors hover:border-blue/30"
                >
                  <h3
                    className="text-2xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-offwhite/50">{value.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
