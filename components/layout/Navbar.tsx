'use client'
import Link from "next/link";
import styles from "./Navbar.module.css";
import NavButton from "@/components/ui/NavButton/NavButton";
import WorkIcon from "@/components/ui/icons/WorkIcon";
import ProcessIcon from "@/components/ui/icons/ProcessIcon";
import ToolsIcon from "@/components/ui/icons/ToolsIcon";
import EyesIcon from "@/components/ui/icons/EyesIcon";
import HeartIcon from "@/components/ui/icons/HeartIcon";
import { usePathname } from "next/navigation";
import BackIcon from "../ui/icons/Back";

export default function Navbar(){
    const pathname = usePathname();
    const isHome = pathname === '/';
    const navLinks = [
        {name: "Work", href: "/work", icone: WorkIcon},
        {name: 'Process', href: '/process', icone: ProcessIcon},
        {name: 'Outils', href: '/outils', icone: ToolsIcon}, 
        {name: 'About', href: '/about', icone: EyesIcon},
        {name: 'Contact', href: '/contact', icone: HeartIcon}
    ]
    return(
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                heloise
            </Link>
            <nav className={styles.navLinks}>

                {!isHome && <NavButton href='/' label="Back" icone={BackIcon} />}
                {navLinks.map((link) => (
                    <NavButton
                    key={link.name}
                    href={link.href}
                    label={link.name}
                    icone={link.icone}
                    />
                ))}

            </nav>
        </header>
    )
}