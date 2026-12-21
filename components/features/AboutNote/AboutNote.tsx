import Link from "next/link";
import styles from "./AboutNote.module.css";

export default function AboutNote() {
  return (
    <div className={styles.container}>

      <div className={styles.topBar}>
        <a
          href="/cv.pdf"
          download="CV-Heloise.pdf"
          className={styles.cvButton}
        >
          Télécharger le CV
        </a>
      </div>

      {/* contenu scrollable dans le téléphone */}
      <div className={styles.scrollBody}>


        <p className={styles.line}>
          <strong>Name:</strong> Héloïse
        </p>

        <p className={styles.line}>
          <strong>Job:</strong> Web developer{" "}
          <span className={styles.mutedNote}>(and a tiny bit of mobile)</span>
        </p>

        <p className={styles.line}>
          <strong>Good at:</strong> Designing functional solutions that put
          humans at the center
        </p>

        <p className={styles.line}>
          <strong>Bad at:</strong> Over-complicating things with heavy motion :)
    
        </p>

        <img
          src="/images/carnet.png"
          alt="Mon carnet"
          className={styles.noteImage}
        />

        <div className={styles.section}>
          <strong className={styles.sectionTitle}>What I do:</strong>

          <p className={styles.groupTitle}>Web Development</p>
          <ul className={styles.list}>
            <li>Frontend development</li>
            <li>Backend development</li>
            <li>API development &amp; integration</li>
          </ul>

          <p className={styles.groupTitle}>Interface &amp; Interaction</p>
          <ul className={styles.list}>
            <li>UI implementation</li>
            <li>CSS styling</li>
            <li>Interactive experiences</li>
            <li>
              Motion and animations{" "}
              <span className={styles.mutedNote}>(just a light touch)</span>
            </li>
          </ul>

          <p className={styles.groupTitle}>
            Mobile Development{" "}
            <span className={styles.mutedNote}>(occasionally)</span>
          </p>
          <ul className={styles.list}>
            <li>Cross-platform mobile applications</li>
            <li>Mobile interfaces</li>
            <li>API integration</li>
          </ul>
        </div>

        <div className={styles.section}>
          <strong className={styles.sectionTitle}>Tools:</strong>

          <div className={styles.toolsGrid}>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Frontend</span>
              <span>Next.js, React, CSS</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Backend</span>
              <span>Laravel </span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Database</span>
              <span>MySQL, PostgreSQL, Supabase (a lot)</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Workflow</span>
              <span>Git, GitHub</span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Mobile</span>
              <span>
                Flutter <span className={styles.mutedNote}>(a little bit)</span>
              </span>
            </div>
            <div className={styles.toolRow}>
              <span className={styles.toolCategory}>Animation</span>
              <span>
                Motion <span className={styles.mutedNote}>(a little bit)</span>
              </span>
            </div>
          </div>
        </div>

        <img
          src="/images/camera.png"
          alt="Appareil photo"
          className={styles.noteImage}
        />

        {/* 7. Hobbies */}
        <div className={styles.section}>
          <strong className={styles.sectionTitle}>Hobbies:</strong>
          <ul className={styles.list}>
            <li>Writing</li>
            <li>Psychology</li>
            <li>Human-computer interaction</li>
            <li>Creativity</li>
            <li>Storytelling</li>
          </ul>
        </div>

        <p className={styles.line}>
          <strong>Want to work with me ? </strong>{" "}
          <Link href="/contact" className={styles.inlineLink}>
            Text me here 
          </Link>
        </p>
      </div>
    </div>
  );
}