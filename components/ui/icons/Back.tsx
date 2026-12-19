"use client";

import { motion } from "motion/react";

type IconProps = {
  isHovered: boolean;
  className?: string;
};

export default function BackIcon({ isHovered, className }: IconProps) {
  return (
    <motion.span
      style={{ display: "inline-flex", transformOrigin: "center" }}
      animate={isHovered ? { x: -3, rotate: -10 } : { x: 0, rotate: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <path d="M9 14 4 9l5-5" />
        <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
      </svg>
    </motion.span>
  );
}