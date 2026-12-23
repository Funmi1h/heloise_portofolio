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
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar(){
    const { locale, toggleLanguage, t } = useLanguage();
    const pathname = usePathname();
    const isHome = pathname === '/';
    const navLinks = [
        { name: t.nav.work, href: "/work", icone: WorkIcon },
        { name: t.nav.process, href: "/process", icone: ProcessIcon },
        { name: t.nav.about, href: "/about", icone: EyesIcon },
        { name: t.nav.contact, href: "/contact", icone: HeartIcon },
    ];
    return(
        <header className={styles.header}>
            <Link href="/" className={styles.logo}>
                heloise
            </Link>
            <nav className={styles.navLinks}>

                {!isHome && <NavButton href='/' label={t.nav.back} icone={BackIcon} />}
                {navLinks.map((link) => (
                    <NavButton
                    key={link.name}
                    href={link.href}
                    label={link.name}
                    icone={link.icone}
                    />
                ))}



                <button
                    type="button"
                    onClick={toggleLanguage}
                    className={styles.langButton}
                    aria-label="Changer de langue"
                    >
                    {locale === "en" ? "FR" : "EN"}
                </button>
            </nav>
        </header>
    )
}