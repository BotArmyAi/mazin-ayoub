"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "LinkedIn", href: "#" },
  { label: "Behance", href: "#" },
  { label: "Dribbble", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-offwhite/10 bg-jet">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12 md:py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl leading-tight md:text-6xl"
              style={{ fontFamily: "var(--font-bebas)" }}
            >
              LET&apos;S CREATE
              <br />
              <span className="text-gradient">SOMETHING BOLD</span>
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-block rounded-full bg-blue px-10 py-4 text-sm font-semibold tracking-widest uppercase text-offwhite transition-all hover:bg-magenta"
                >
                  Start a Project
                </Link>
              </MagneticButton>
            </motion.div>
          </div>

          <div className="flex flex-col justify-between gap-8 md:items-end">
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="mailto:hello@mazinayoub.com"
                className="animated-underline text-lg text-offwhite/80 transition-colors hover:text-offwhite"
              >
                hello@mazinayoub.com
              </a>
              <a
                href="tel:+1234567890"
                className="animated-underline text-lg text-offwhite/80 transition-colors hover:text-offwhite"
              >
                +1 (234) 567-890
              </a>
            </div>
            <div className="flex gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm tracking-widest uppercase text-offwhite/50 transition-colors hover:text-blue"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-offwhite/10 pt-8 md:flex-row">
          <p className="text-sm text-offwhite/30">
            &copy; {new Date().getFullYear()} Mazin Ayoub. All rights reserved.
          </p>
          <p className="text-sm text-offwhite/30">
            Designed &amp; Developed by Mazin Ayoub
          </p>
        </div>
      </div>
    </footer>
  );
}
