"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./AboutNote.module.css";

export default function AboutNote() {
  const { t } = useLanguage();

  return (
    <div className={styles.container}>

      <div className={styles.topBar}>
        <a
          href="/images/CV_Heloise_AKOHOU.pdf"
          download="CV_Heloise_AKOHOU.pdf"
          className={styles.cvButton}
        >
          {t.about.cvButton}
        </a>
      </div>

      {/* contenu scrollable dans le téléphone */}
      <div className={styles.scrollBody}>


        <p className={styles.line}>
          <strong>{t.about.nameLabel}</strong> Héloïse
        </p>

        <p className={styles.line}>
          <strong>{t.about.jobLabel}</strong> {t.about.jobValue}{" "}
          <span className={styles.mutedNote}>{t.about.jobNote}</span>
        </p>

        <p className={styles.line}>
          <strong>{t.about.goodAtLabel}</strong> {t.about.goodAtValue}
        </p>

        <p className={styles.line}>
          <strong>{t.about.badAtLabel}</strong> {t.about.badAtValue}
        </p>

        <img
          src="/images/carnet.png"
          alt="Mon carnet"
          className={styles.noteImage}
        />

        <div className={styles.section}>
          <strong className={styles.sectionTitle}>{t.about.whatIDoLabel}</strong>

          <p className={styles.groupTitle}>{t.about.webTitle}</p>
          <ul className={styles.list}>
            {t.about.webItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className={styles.groupTitle}>{t.about.interfaceTitle}</p>
          <ul className={styles.list}>
            {t.about.interfaceItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>
              {t.about.interfaceMotion}{" "}
              <span className={styles.mutedNote}>
                {t.about.interfaceMotionNote}
              </span>
            </li>
          </ul>

          <p className={styles.groupTitle}>
            {t.about.mobileTitle}{" "}
            <span className={styles.mutedNote}>{t.about.mobileNote}</span>
          </p>
          <ul className={styles.list}>
            {t.about.mobileItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <strong className={styles.sectionTitle}>{t.about.toolsLabel}</strong>

          <div className={styles.toolsGrid}>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.frontend}</span>
              <span>Next.js, React, CSS</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.backend}</span>
              <span>Laravel </span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.database}</span>
              <span>{t.about.tools.databaseValue}</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.workflow}</span>
              <span>Git, GitHub</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.mobile}</span>
              <span>
                Flutter{" "}
                <span className={styles.mutedNote}>{t.about.tools.littleBit}</span>
              </span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>{t.about.tools.animation}</span>
              <span>
                Motion{" "}
                <span className={styles.mutedNote}>{t.about.tools.littleBit}</span>
              </span>
            </div>
          </div>
        </div>

     

        {/* 7. Hobbies */}
        <div className={styles.section}>
          <strong className={styles.sectionTitle}>{t.about.hobbiesLabel}</strong>
          <ul className={styles.list}>
            {t.about.hobbies.map((hobby) => (
              <li key={hobby}>{hobby}</li>
            ))}
          </ul>
        </div>

        <p className={styles.line}>
          <strong>{t.about.ctaBold}</strong>{" "}
          <Link href="/contact" className={styles.inlineLink}>
            {t.about.ctaLink}
          </Link>
        </p>
      </div>
    </div>
  );
}