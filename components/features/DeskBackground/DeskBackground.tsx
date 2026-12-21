import { collageImages } from "@/lib/collageData";
import styles from "./DeskBackground.module.css";

export default function DeskBackground() {
  return (
    <div className={styles.deskLayer} aria-hidden="true">
      {collageImages.map((image) => (
        <div
          key={image.id}
          className={styles.deskItem}
          style={{
            left: `${image.buildLeft}%`,
            top: `${image.buildTop}%`,
            width: image.width,
            zIndex: image.depth,
            transform: `translate(-50%, -50%) rotate(${image.buildRotate}deg)`,
          }}
        >
          <img
            src={image.src}
            alt=""
            className={styles.deskImage}
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}