"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  index: number;
}

export default function ProjectCard({ title, category, image, index }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["12deg", "-12deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-12deg", "12deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="tilt-card group relative cursor-pointer"
      data-cursor="pointer"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-offwhite/5">
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover transition-transform duration-700 ${
            hovered ? "scale-110" : "scale-100"
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-t from-jet/90 via-jet/20 to-transparent transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-60"
          }`}
        />
        <div className="absolute bottom-0 left-0 p-6" style={{ transform: "translateZ(40px)" }}>
          <p className="mb-2 text-xs tracking-widest uppercase text-blue">{category}</p>
          <h3
            className="text-2xl text-offwhite md:text-3xl"
            style={{ fontFamily: "var(--font-bebas)" }}
          >
            {title}
          </h3>
        </div>
        <motion.div
          className="absolute top-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue"
          initial={{ scale: 0, opacity: 0 }}
          animate={hovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ transform: "translateZ(60px)" }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F2F2F2" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </motion.div>
      </div>
    </motion.div>
  );
}
