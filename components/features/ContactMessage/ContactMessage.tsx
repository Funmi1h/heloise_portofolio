"use client"
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ContactMessage.module.css"
import { p } from "motion/react-client";

export default function ContactMessage(){

    const router = useRouter();

    const [from, setForm] = useState("");
    const [to] = useState("ak.heloise2007@gmail.com");
    const [message, setMessage] = useState("");
    const [sent, setSent]= useState(false);

    const [isSending, setIsSending] = useState(false);
    const [error, setError] = useState("");

    const canSend = from.trim().length > 0 &&  message.trim().length > 0;
    const handleSubmit = async (e: FormEvent)=>{
        e.preventDefault();
        if(!canSend) return;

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
                setError(data.error || "Erreur lors de l'envoi.");
                return
            }
            setSent(true);
            setForm("");
            setMessage("");

        }catch{
            setError("Impossible de contacter le serveur.");


        }finally{
            setIsSending(false);
        }

        const subject = encodeURIComponent("Message depuis ton portfolio");
        const body = encodeURIComponent(`De: ${from}\n\n${message}`);

        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        setSent(true);
    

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
                    Cancel
                    </button>

                <h1 className={styles.title}>New Message</h1>

                <button
                    type="submit"
                    disabled={!canSend}
                    className={styles.sendBtn}
                >
                    {isSending? "..." : "Send"}
                    Send
                </button>
                </div>

                <div className={styles.scrollBody}>
                    {sent ?(
                        <p>
                            Message envoyé ! je te répondrai tres vite. 
                        </p>
                    ):(
                        <>
                            <div className={styles.row}>
                            <label htmlFor="contact-from" className={styles.label}>
                                From:
                            </label>
                            <input
                                id="contact-from"
                                type="email"
                                value={from}
                                onChange={(e) => setForm(e.target.value)}
                                placeholder="you@somewhere.com"
                                className={styles.input}
                                required
                            />
                            </div>

                            <div className={styles.row}>
                            <label htmlFor="contact-to" className={styles.label}>
                                To:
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
                            placeholder="Let's work together! What are we making? :)"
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