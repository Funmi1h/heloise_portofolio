"use client";

import { ReactNode, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import DeskBackground from "@/components/features/DeskBackground/DeskBackground";
import styles from "./PhoneMockup.module.css";

type PhoneMockupProps = {
  children: ReactNode;
};

export default function PhoneMockup({ children }: PhoneMockupProps) {
  const router = useRouter();
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const updateTime = () => {
      setTime(
        new Date().toLocaleTimeString("fr-FR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };

    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <DeskBackground />

      <section className={styles.wrapper}>
        <motion.div
          className={styles.phoneStage}
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className={styles.screen}>
            <div className={styles.statusBar}>
              <span>{time}</span>

              <div className={styles.statusIcons} aria-hidden="true">
                {/* Barres réseau */}
                <svg
                  viewBox="0 0 16 12"
                  className={styles.signalIcon}
                  fill="currentColor"
                >
                  <rect x="1" y="8" width="2.2" height="3" rx="0.6" />
                  <rect x="4.5" y="6" width="2.2" height="5" rx="0.6" />
                  <rect x="8" y="3.5" width="2.2" height="7.5" rx="0.6" />
                  <rect
                    x="11.5"
                    y="1"
                    width="2.2"
                    height="10"
                    rx="0.6"
                    opacity="0.35"
                  />
                </svg>

                {/* Wi-Fi */}
                <svg
                  viewBox="0 0 16 12"
                  className={styles.wifiIcon}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                >
                  <path d="M1.5 4.2a9.5 9.5 0 0 1 13 0" />
                  <path d="M4 6.8a6 6 0 0 1 8 0" />
                  <circle cx="8" cy="10" r="1" fill="currentColor" stroke="none" />
                </svg>

                {/* Batterie iOS avec 15 */}
                <div className={styles.batteryWrap}>
                  <div className={styles.batteryBody}>
                    <span className={styles.batteryFill} />
                    <span className={styles.batteryText}>15</span>
                  </div>
                  <span className={styles.batteryTip} />
                </div>
              </div>
            </div>

            <div className={styles.appContent}>{children}</div>
          </div>

          <img
            src="/images/phone.png"
            alt="Cadre du téléphone"
            className={styles.phoneCase}
          />

          <button
            type="button"
            onClick={() => router.push("/")}
            className={styles.btnHome}
            aria-label="Retour à l'accueil"
          />
        </motion.div>
      </section>
    </>
  );
}