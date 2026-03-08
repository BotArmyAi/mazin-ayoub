"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const ringX = useSpring(cursorX, { damping: 25, stiffness: 300 });
  const ringY = useSpring(cursorY, { damping: 25, stiffness: 300 });
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const isHovering = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.innerWidth < 768) return;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.dataset.cursor === "pointer"
      ) {
        isHovering.current = true;
        if (dotRef.current) {
          dotRef.current.style.transform = "translate(-50%, -50%) scale(2.5)";
          dotRef.current.style.background = "#FF3366";
          dotRef.current.style.mixBlendMode = "difference";
        }
        if (ringRef.current) {
          ringRef.current.style.transform = "translate(-50%, -50%) scale(1.5)";
          ringRef.current.style.borderColor = "#FF3366";
        }
      }
    };

    const handleMouseOut = () => {
      isHovering.current = false;
      if (dotRef.current) {
        dotRef.current.style.transform = "translate(-50%, -50%) scale(1)";
        dotRef.current.style.background = "#0066FF";
        dotRef.current.style.mixBlendMode = "normal";
      }
      if (ringRef.current) {
        ringRef.current.style.transform = "translate(-50%, -50%) scale(1)";
        ringRef.current.style.borderColor = "#0066FF";
      }
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      <motion.div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[10001] hidden h-3 w-3 rounded-full bg-blue md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          transition: "background 0.2s, transform 0.2s, mix-blend-mode 0.2s",
        }}
      />
      <motion.div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[10001] hidden h-10 w-10 rounded-full border-2 border-blue md:block"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          transition: "border-color 0.2s, transform 0.2s",
        }}
      />
    </>
  );
}
