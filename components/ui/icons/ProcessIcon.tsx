"use client"

import { motion } from "motion/react";

type IconProps = {
    isHovered: boolean;
    className?: string
}
export default function ProcessIcon({isHovered, className}: IconProps){
    return(
        <motion.svg 
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      className={className}

      animate = {isHovered ? {rotate: 360}: {rotate: 0}}
      transition={isHovered ? {duration: 2, repeat: Infinity, ease: "linear"}
                            : {duration: 0.4, ease: "easeOut"}
    
    }
    >
        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07 19.07 4.93" />
    </motion.svg>
    )
    

}