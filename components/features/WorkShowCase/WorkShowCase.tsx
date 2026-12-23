"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/lib/projectsData";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./WorkShowCase.module.css";

export default function WorkShowcase() {
    //pour suivre quel projet est affiché 
  const [currentIndex, setCurrentIndex] = useState(0);
  const { locale, t } = useLanguage();
  const project = projects[currentIndex];

  return (
    <section className={styles.wrapper}>
      <div className={styles.cardStage}>
        {/* Cadre dessiné à la main + texte courbé tout autour */}
        <svg
          viewBox="0 0 680 450"
          className={styles.frameSvg}
          aria-hidden="true"
        >
          <defs>
            {/* Chemin invisible légèrement à l'extérieur du cadre pour guider le texte */}
            <path
              id="workTextPath"
              d="M 72 32 H 608 A 40 40 0 0 1 648 72 V 378 A 40 40 0 0 1 608 418 H 72 A 40 40 0 0 1 32 378 V 72 A 40 40 0 0 1 72 32 Z"
            />
          </defs>

          {/* Bordure rectangle arrondi effet dessiné à la main */}
          <path
            d="M 74 47 Q 220 44 350 47 T 608 48 Q 634 49 634 74 Q 636 225 633 376 Q 632 403 606 404 Q 440 406 310 403 T 72 403 Q 46 402 46 376 Q 44 220 47 74 Q 47 47 74 47 Z"
            fill="#ffffff"
            stroke="var(--text-main)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Texte courbé suivant la bordure */}
          <text className={styles.curvedText}>
            <textPath href="#workTextPath" startOffset="0%">
              <tspan className={styles.projectTitle}>{project.title}</tspan>
              <tspan>{" ★ "}{project.description[locale]}</tspan>
              <tspan>{` ★ ${t.work.roleLabel} `}{project.role[locale]}</tspan>
              <tspan>{` ★ ${t.work.stackLabel} `}{project.stack}</tspan>
              <tspan>{` ★ ${t.work.openProject}`}</tspan>
            </textPath>
          </text>
        </svg>

        {/* Image du projet centrée à l'intérieur du cadre */}
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className={styles.imageLink}
          aria-label={`${t.work.openAria} ${project.title}`}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={project.id}
              src={project.image}
              alt={project.title}
              className={styles.projectImage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </AnimatePresence>
        </a>

        {/* Petits ronds de pagination dessinés à la main en bas à gauche */}
        <div className={styles.pagination} aria-label={t.work.navAria}>
          {projects.map((item, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentIndex(index)}
                className={`${styles.dotButton} ${
                  isActive ? styles.dotButtonActive : ""
                }`}
                aria-label={`${t.work.openAria} ${item.title}`}
                aria-pressed={isActive}
              >
                <svg viewBox="0 0 24 24" className={styles.dotIcon} fill="none">
                  <path
                    d="M 12 3.5 C 17 3.2 20.8 7 20.5 12.2 C 20.2 17.3 16.5 20.6 11.8 20.5 C 6.8 20.4 3.4 16.8 3.6 11.9 C 3.8 7.1 7.2 3.8 12 3.5 Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  {isActive && (
                    <path
                      d="M 6.5 6.8 L 17.2 17.4 M 17.4 6.6 L 6.8 17.2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  )}
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}