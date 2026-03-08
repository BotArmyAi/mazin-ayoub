"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextReveal from "@/components/TextReveal";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticButton from "@/components/MagneticButton";
import PageTransition from "@/components/PageTransition";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Print Brokerage",
    subtitle: "From Concept to Delivery",
    color: "#0066FF",
    offerings: [
      { name: "Vendor Sourcing & Management", desc: "Connecting you with the best print vendors for quality, price, and turnaround time." },
      { name: "Quality Control", desc: "Rigorous inspection at every stage ensures your prints meet the highest standards." },
      { name: "Cost Optimization", desc: "Leveraging industry relationships to get premium quality at competitive prices." },
      { name: "Project Coordination", desc: "End-to-end management of your print projects, from proofing to delivery." },
    ],
  },
  {
    number: "02",
    title: "Graphic Design",
    subtitle: "Visual Stories That Resonate",
    color: "#FF3366",
    offerings: [
      { name: "Brand Identity", desc: "Complete brand systems — logos, color palettes, typography, and brand guidelines." },
      { name: "Print Collateral", desc: "Business cards, brochures, packaging, posters, and everything in between." },
      { name: "Digital Assets", desc: "Social media graphics, email templates, digital ads, and presentations." },
      { name: "Creative Direction", desc: "Strategic visual thinking that elevates your brand across all touchpoints." },
    ],
  },
  {
    number: "03",
    title: "Web Development",
    subtitle: "Digital Experiences That Convert",
    color: "#0066FF",
    offerings: [
      { name: "Custom Websites", desc: "Bespoke websites built with modern tech stacks for performance and scalability." },
      { name: "E-Commerce Solutions", desc: "Online stores that look stunning and drive conversions." },
      { name: "Web Applications", desc: "Complex web apps with intuitive UIs and robust backend architecture." },
      { name: "Maintenance & Support", desc: "Ongoing updates, performance optimization, and technical support." },
    ],
  },
];

export default function ServicesPage() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    sectionRefs.current.forEach((section) => {
      if (!section) return;
      gsap.fromTo(
        section.querySelectorAll(".offering-item"),
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
          },
        }
      );
    });
  }, []);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="flex min-h-[60vh] items-end pb-16 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <ScrollReveal>
            <p className="mb-4 text-sm tracking-[0.3em] uppercase text-magenta">Services</p>
          </ScrollReveal>
          <TextReveal
            as="h1"
            className="text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-offwhite"
          >
            What I Bring to the Table
          </TextReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-offwhite/60">
              Three interconnected disciplines, one creative vision. Every project gets the full
              spectrum of my expertise.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      {services.map((service, i) => (
        <section
          key={service.number}
          ref={(el) => { sectionRefs.current[i] = el; }}
          className="border-t border-offwhite/10 py-24 md:py-32"
        >
          <div className="mx-auto max-w-[1400px] px-6 md:px-12">
            <div className="grid gap-12 md:grid-cols-2 md:gap-24">
              <div>
                <ScrollReveal>
                  <span
                    className="text-[8rem] leading-none md:text-[12rem]"
                    style={{
                      fontFamily: "var(--font-bebas)",
                      WebkitTextStroke: `2px ${service.color}`,
                      color: "transparent",
                    }}
                  >
                    {service.number}
                  </span>
                </ScrollReveal>
                <TextReveal
                  as="h2"
                  className="mt-[-2rem] text-[clamp(2.5rem,5vw,5rem)] leading-[1] text-offwhite"
                >
                  {service.title}
                </TextReveal>
                <ScrollReveal delay={0.2}>
                  <p className="mt-4 text-lg text-offwhite/50">{service.subtitle}</p>
                </ScrollReveal>
              </div>

              <div className="space-y-8">
                {service.offerings.map((offering) => (
                  <div
                    key={offering.name}
                    className="offering-item group border-b border-offwhite/10 pb-8"
                  >
                    <h3 className="mb-2 text-xl font-semibold text-offwhite transition-colors group-hover:text-blue">
                      {offering.name}
                    </h3>
                    <p className="text-offwhite/50">{offering.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="border-t border-offwhite/10 bg-offwhite/[0.02] py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="mb-16">
            <ScrollReveal>
              <p className="mb-4 text-sm tracking-[0.3em] uppercase text-blue">Process</p>
            </ScrollReveal>
            <TextReveal as="h2" className="text-[clamp(2rem,5vw,4rem)] leading-[1] text-offwhite">
              How we work together
            </TextReveal>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "01", title: "Discover", desc: "Understanding your goals, audience, and vision through deep conversation." },
              { step: "02", title: "Strategize", desc: "Crafting a creative strategy and project roadmap that aligns with your objectives." },
              { step: "03", title: "Create", desc: "Bringing the vision to life through iterative design and development." },
              { step: "04", title: "Deliver", desc: "Polishing, testing, and delivering work that exceeds expectations." },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group rounded-xl border border-offwhite/10 p-8 transition-colors hover:border-blue/30"
                >
                  <span
                    className="text-4xl text-blue"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {item.step}
                  </span>
                  <h3
                    className="mt-4 text-2xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-offwhite/50">{item.desc}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 text-center md:px-12">
          <TextReveal as="h2" className="text-[clamp(2.5rem,6vw,5rem)] leading-[1] text-offwhite">
            Ready to elevate your brand?
          </TextReveal>
          <ScrollReveal delay={0.3} className="mt-8">
            <MagneticButton className="inline-block">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-blue to-magenta px-12 py-5 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:shadow-[0_0_40px_rgba(0,102,255,0.3)]"
              >
                Start a Project
              </Link>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
