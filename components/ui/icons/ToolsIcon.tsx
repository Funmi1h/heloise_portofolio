"use client";

import { motion } from "motion/react";

type IconProps = {
  isHovered: boolean;
  className?: string;
};

export default function ToolsIcon({ isHovered, className }: IconProps) {
  return (
    <motion.svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      animate={isHovered ? { y: -2, rotate: -6 } : { y: 0, rotate: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <rect width="12" height="15" x="8" y="7" rx="2" />
      <path d="M4 17V5a2 2 0 0 1 2-2h10" />
    </motion.svg>
  );
}