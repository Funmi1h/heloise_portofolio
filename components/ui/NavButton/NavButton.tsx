"use client"
import { motion, animate, hover } from "motion/react"
import Link from "next/link";
import { ComponentType, useState } from "react";
import styles from "./NavButton.module.css";
type NavButtonProps = {
    href: string;
    label: string;
    isActive?: boolean;
    icone: ComponentType<{isHovered: boolean; className?: string}>;
}
export default function NavButton({href, label, icone: Icon, isActive: isActive}: NavButtonProps){
    const [isHovered, setIsHovered] = useState(false)

    const onHoverStart= () => setIsHovered(true);
    const onHoverEnd = () => setIsHovered(false);
    
    return(  
        <motion.div 
            onHoverStart={onHoverStart}
            onHoverEnd={onHoverEnd}
            whileHover={{ y: -2}}
            whileTap={{scale: 0.96}}
            //la couleur change 
            //pour le process la roue tourne 
            //les yeux du about suive toujours le curseur meme sasn hiver 
            //le coeur bat au hover pour le contact 

        >               
            <Link 
                href={href} 
                aria-current= {isActive ? "page" : undefined}

                className={`${styles.button} ${isActive ? styles.active : ""}`}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <Icon isHovered= {isHovered}className={styles.icon}/>
                <span>{label}</span>
            </Link>    
        </motion.div> 
    )

}