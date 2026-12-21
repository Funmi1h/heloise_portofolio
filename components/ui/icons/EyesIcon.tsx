"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

type IconProps = {
  isHovered: boolean;
  className?: string;
};

export default function EyesIcon({ isHovered, className }: IconProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const pupilX = useSpring(rawX, { stiffness: 300, damping: 25 });
  const pupilY = useSpring(rawY, { stiffness: 300, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!svgRef.current) return;

      const rect = svgRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(Math.hypot(dx, dy) / 60, 1);
      const maxOffset = 1.6;

      rawX.set(Math.cos(angle) * maxOffset * distance);
      rawY.set(Math.sin(angle) * maxOffset * distance);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [rawX, rawY]);

  return (
    <motion.span
      style={{ display: "inline-flex", transformOrigin: "center" }}
      animate={isHovered ? { scaleY: [1, 0.2, 1] } : { scaleY: 1 }}
      transition={{ duration: 0.25 }}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className={className}
      >
        {/* Œil gauche */}
        <ellipse cx="7" cy="12" rx="4.2" ry="7.5" />
        <motion.circle
          cx="8.5"
          cy="12"
          r="1.4"
          fill="currentColor"
          style={{ x: pupilX, y: pupilY }}
        />

        {/* Œil droit */}
        <ellipse cx="18" cy="12" rx="4.2" ry="7.5" />
        <motion.circle
          cx="15.5"
          cy="12"
          r="1.4"
          fill="currentColor"
          style={{ x: pupilX, y: pupilY }}
        />
      </svg>
    </motion.span>
  );
}