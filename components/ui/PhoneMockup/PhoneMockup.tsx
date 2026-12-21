"use client"

import { useEffect, useState } from "react";
import styles from "./PhoneMockup.module.css"
import { motion } from "motion/react";
import { ReactNode } from "react";
import { useRouter } from "next/navigation";

type PhoneMockupProps= {
    children: ReactNode
}

export default function PhoneMockup({children}: PhoneMockupProps){
    const router = useRouter();
    const [time, setTime] = useState("--:--");
    
    useEffect(()=>{
        const updateTime= ()=>{
            setTime(
                new Date().toLocaleTimeString("fr-FR", {
                    hour:"2-digit",
                    minute:"2-digit"
                })
            )
        };

        updateTime();
        const timer= setInterval(updateTime, 30000);
        return() => clearInterval(timer);

    },[]);
    return(
        <section className={styles.wrapper}>

            <motion.div className={styles.phoneStage}
            initial={{ opacity: 0, y: 24, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            >

            
                <div className={styles.screen}>
                    <div className={styles.statusBar}> 
                        <span>{time}</span>
                         <span className={styles.battery}>15</span>
                    </div>

                    <div className={styles.appContent}>{children}</div>
            
                    
                </div>

                <img src="/images/phone.png" alt="cadre du telephone " className={styles.phoneCase} />

                <button
                    type="button"
                    onClick={()=>router.push("/")} 
                    className={styles.btnHome}
                    aria-label="Retour à l'accueil">

                </button>
            </motion.div>
        </section>
    );
}