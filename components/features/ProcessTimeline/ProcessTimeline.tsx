"use client";

import { useState } from "react";
import { motion } from "motion/react";
import DeskBackground from "@/components/features/DeskBackground/DeskBackground";
import styles from "./ProcessTimeline.module.css";

type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

const processSteps: ProcessStep[] = [
  {
    number: "1",
    title: "Understanding the idea",
    description:
      "Everything starts with an idea or a problem to solve. I take the time to understand the need, the project goals, and the people it's built for.",
  },
  {
    number: "2",
    title: "Planning & Exploring",
    description:
      "I think through different ways to turn that idea into a real solution, exploring the right features, technologies, and approaches.",
  },
  {
    number: "3",
    title: "Designing the solution",
    description:
      "Before writing code, I map out the product's structure: its architecture, organization, interfaces, and how every part connects.",
  },
  {
    number: "4",
    title: "Bringing it to life",
    description:
      "Time to build. I craft the interfaces, set up the backend logic, design the APIs, and connect all the moving pieces together.",
  },
  {
    number: "5",
    title: "Testing & Improving",
    description:
      "I test the product, spot issues, and refine the details—because a working first version isn't always a finished one.",
  },
];

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      <DeskBackground excludeIds={[4, 13]}/>

      <section className={styles.wrapper}>
        <div className={styles.container}>
          <h1 className={styles.heading}>My Process</h1>

          <ol className={styles.list}>
            {processSteps.map((step, index) => {
              const isActive = index === activeStep;

              return (
                <li key={step.number}>
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    aria-pressed={isActive}
                    className={`${styles.stepButton} ${
                      isActive ? styles.stepButtonActive : ""
                    }`}
                  >
                    <span className={styles.numberWrap}>
                      <span>{step.number}</span>

                      {isActive && (
                        <svg
                          viewBox="0 0 44 44"
                          className={styles.circleSvg}
                          fill="none"
                          aria-hidden="true"
                        >
                          <motion.path
                            d="M 22 4 C 33 3.5 40.5 11.5 39.8 22.5 C 39.1 33.5 31.2 40.2 21.4 39.8 C 10.8 39.4 4.2 31.8 4.6 21.5 C 5 11.6 12.2 4.5 22.5 4.2"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                          />
                        </svg>
                      )}
                    </span>

                    <span className={styles.stepTitle}>{step.title}</span>

                    <p className={styles.stepDescription}>{step.description}</p>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}