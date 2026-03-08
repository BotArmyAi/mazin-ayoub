"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import TextReveal from "@/components/TextReveal";
import ScrollReveal from "@/components/ScrollReveal";
import MagneticButton from "@/components/MagneticButton";
import PageTransition from "@/components/PageTransition";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="flex min-h-[50vh] items-end pb-16 pt-32">
        <div className="mx-auto w-full max-w-[1400px] px-6 md:px-12">
          <ScrollReveal>
            <p className="mb-4 text-sm tracking-[0.3em] uppercase text-magenta">Contact</p>
          </ScrollReveal>
          <TextReveal
            as="h1"
            className="text-[clamp(3rem,10vw,10rem)] leading-[0.9] text-offwhite"
          >
            Let&apos;s Talk
          </TextReveal>
          <ScrollReveal delay={0.3}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-offwhite/60">
              Have a project in mind? Whether it&apos;s print, design, or web — I&apos;d love to
              hear about it. Let&apos;s create something extraordinary.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-offwhite/10 py-24 md:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <div className="grid gap-16 md:grid-cols-5 md:gap-24">
            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-blue/30 p-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue/20"
                  >
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0066FF" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </motion.div>
                  <h3
                    className="text-4xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="mt-4 text-offwhite/60">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-10">
                  <ScrollReveal delay={0.1}>
                    <div className="group relative">
                      <label className="mb-2 block text-xs tracking-widest uppercase text-offwhite/40">
                        Your Name
                      </label>
                      <motion.input
                        whileFocus={{ borderColor: "#0066FF" }}
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="form-input"
                      />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.15}>
                    <div className="group relative">
                      <label className="mb-2 block text-xs tracking-widest uppercase text-offwhite/40">
                        Email Address
                      </label>
                      <motion.input
                        whileFocus={{ borderColor: "#0066FF" }}
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="form-input"
                      />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.2}>
                    <div className="group relative">
                      <label className="mb-2 block text-xs tracking-widest uppercase text-offwhite/40">
                        Service Interested In
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="form-input bg-transparent"
                      >
                        <option value="" className="bg-jet">Select a service</option>
                        <option value="print" className="bg-jet">Print Brokerage</option>
                        <option value="design" className="bg-jet">Graphic Design</option>
                        <option value="web" className="bg-jet">Web Development</option>
                        <option value="multiple" className="bg-jet">Multiple Services</option>
                      </select>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.25}>
                    <div className="group relative">
                      <label className="mb-2 block text-xs tracking-widest uppercase text-offwhite/40">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="form-input bg-transparent"
                      >
                        <option value="" className="bg-jet">Select budget range</option>
                        <option value="5k" className="bg-jet">Under $5,000</option>
                        <option value="10k" className="bg-jet">$5,000 - $10,000</option>
                        <option value="25k" className="bg-jet">$10,000 - $25,000</option>
                        <option value="50k" className="bg-jet">$25,000+</option>
                      </select>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.3}>
                    <div className="group relative">
                      <label className="mb-2 block text-xs tracking-widest uppercase text-offwhite/40">
                        Tell Me About Your Project
                      </label>
                      <motion.textarea
                        whileFocus={{ borderColor: "#0066FF" }}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Describe your project, goals, and timeline..."
                        className="form-input resize-none"
                      />
                    </div>
                  </ScrollReveal>

                  <ScrollReveal delay={0.35}>
                    <MagneticButton>
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-blue to-magenta px-12 py-5 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:shadow-[0_0_40px_rgba(0,102,255,0.3)] md:w-auto"
                      >
                        Send Message
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                      </button>
                    </MagneticButton>
                  </ScrollReveal>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="md:col-span-2">
              <ScrollReveal delay={0.1}>
                <div className="mb-12">
                  <h3
                    className="mb-4 text-2xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    Get In Touch
                  </h3>
                  <div className="space-y-4">
                    <a
                      href="mailto:hello@mazinayoub.com"
                      className="animated-underline block text-lg text-offwhite/80 transition-colors hover:text-blue"
                    >
                      hello@mazinayoub.com
                    </a>
                    <a
                      href="tel:+1234567890"
                      className="animated-underline block text-lg text-offwhite/80 transition-colors hover:text-blue"
                    >
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="mb-12">
                  <h3
                    className="mb-4 text-2xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    Follow Me
                  </h3>
                  <div className="space-y-3">
                    {["Instagram", "LinkedIn", "Behance", "Dribbble"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="animated-underline block text-offwhite/60 transition-colors hover:text-blue"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3}>
                <div>
                  <h3
                    className="mb-4 text-2xl text-offwhite"
                    style={{ fontFamily: "var(--font-bebas)" }}
                  >
                    Based In
                  </h3>
                  <p className="text-offwhite/60">
                    Available worldwide.<br />
                    Remote-friendly.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.4}>
                <div className="mt-12 rounded-xl border border-offwhite/10 p-6">
                  <p className="text-sm text-offwhite/40">
                    Typically respond within 24 hours. For urgent inquiries, please call directly.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
