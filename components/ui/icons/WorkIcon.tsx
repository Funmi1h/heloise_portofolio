"use client";

import { motion } from "motion/react";

type IconProps = {
  isHovered: boolean;
  className?: string;
};

export default function WorkIcon({ isHovered, className }: IconProps) {
  return (
    <motion.span
      style={{ display: "inline-flex", transformOrigin: "center" }}
      animate={isHovered ? { rotate: [0, -25, 12, 0] } : { rotate: 0 }}
      transition={{ duration: 0.45, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M6 5h9c1.5 0 3 .8 4 2.5-1.5.5-2.5 1.5-4 1.5H6a1.5 1.5 0 0 1-1.5-1.5v-1A1.5 1.5 0 0 1 6 5Z" />
        <path d="M10 9v11a1.5 1.5 0 0 0 3 0V9" />
      </svg>
    </motion.span>
  );
}