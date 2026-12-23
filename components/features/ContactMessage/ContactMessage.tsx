"use client"
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./ContactMessage.module.css"

export default function ContactMessage(){

    const router = useRouter();
    const { t } = useLanguage();

    const [from, setForm] = useState("");
    const [to] = useState("ak.heloise2007@gmail.com");
    const [message, setMessage] = useState("");
    const [sent, setSent]= useState(false);

    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState("");

    const canSend = from.trim().length > 0 &&  message.trim().length > 0;
    const handleSubmit = async (e: FormEvent)=>{
        e.preventDefault();
        if(!canSend || isSending) return;

        setIsSending(true);
        setError("");

        try{

            const response = await fetch("/api/contact", {
                method: "POST",
                headers:{"Content-Type": "application/json"},
                body: JSON.stringify({from, message})
            });

            const data = await response.json();

            if(!response.ok){
                setError(data.error || t.contact.sendError);
                return
            }
            setSent(true);
            setForm("");
            setMessage("");

        }catch{
            setError(t.contact.serverError);


        }finally{
            setIsSending(false);
        }
    };

    const handleCancel = ()=>{
        if(from || message){
            setForm("");
            setMessage("");
            setError("");
            setSent(false);
        }else{
            router.push("/")
        }
    }
    return(
        
            <form onSubmit={handleSubmit} className= {styles.form}>
                <div className={styles.header}>
                    <button
                    type="button"
                    onClick={handleCancel}
                    className={styles.cancelBtn}
                    >
                    {t.contact.cancel}
                    </button>

                <h1 className={styles.title}>{t.contact.title}</h1>

                <button
                    type="submit"
                    disabled={!canSend || isSending}
                    className={styles.sendBtn}
                >
                    {isSending ? "..." : t.contact.send}
                </button>
                </div>

                <div className={styles.scrollBody}>
                    {sent ?(
                        <div className={styles.sentState}>
                            <p>{t.contact.sentText}</p>
                            <button
                                type="button"
                                onClick={() => setSent(false)}
                                className={styles.resetBtn}
                            >
                                {t.contact.sendAnother}
                            </button>
                        </div>
                    ):(
                        <>
                            <div className={styles.row}>
                            <label htmlFor="contact-from" className={styles.label}>
                                {t.contact.fromLabel}
                            </label>
                            <input
                                id="contact-from"
                                type="email"
                                value={from}
                                onChange={(e) => setForm(e.target.value)}
                                placeholder={t.contact.fromPlaceholder}
                                className={styles.input}
                                required
                            />
                            </div>

                            <div className={styles.row}>
                            <label htmlFor="contact-to" className={styles.label}>
                                {t.contact.toLabel}
                            </label>
                            <input
                                id="contact-to"
                                type="email"
                                value={to}
                                readOnly
                                className={`${styles.input} ${styles.readOnlyInput}`}
                            />
                            </div>

                            <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={t.contact.messagePlaceholder}
                            className={styles.messageArea}
                            aria-label="Message"
                            required
                            />
                            {error && <p className={styles.errorText}>
                                {error}
                                </p>}     
                        </>

                    )}

                </div>


            </form>
    )
}