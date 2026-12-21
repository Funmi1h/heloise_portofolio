"use client"
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ContactMessage.module.css"

export default function ContactMessage(){

    const router = useRouter();

    const [from, setForm] = useState("");
    const [to] = useState("ak.heloise2007@gmail.com");
    const [message, setMessage] = useState("");
    const [sent, setSent]= useState(false);

    const canSend = from.trim().length > 0 &&  message.trim().length > 0;
    const handleSubmit = (e: FormEvent)=>{
        e.preventDefault();
        if(!canSend) return;

        const subject = encodeURIComponent("Message depuis ton portfolio");
        const body = encodeURIComponent(`De: ${from}\n\n${message}`);

        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        setSent(true);
    

    };

    const handleCancel = ()=>{
        if(from || message){
            setForm("");
            setMessage("");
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
                    Send
                </button>
                </div>

                <div className={styles.scrollBody}>
                    {sent ?(
                        <div className={styles.sentState}>
                            <p>Ton message est prêt dans ton application mail !</p>
                            <button
                            type="button"
                            onClick={() => setSent(false)}
                            className={styles.resetBtn}
                            >
                            Écrire un autre message
                            </button>
                        </div>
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
                                        
                        </>

                    )}

                </div>


            </form>
    )
}