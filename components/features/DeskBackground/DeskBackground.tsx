import { collageImages } from "@/lib/collageData";
import styles from "./DeskBackground.module.css";
type DeskBackgroundProps = {
  excludeIds?: number[];
};
export default function DeskBackground({excludeIds = []}: DeskBackgroundProps) {

    const visibleImages = collageImages.filter(
        (image)=> !excludeIds.includes(image.id)
    );
  return (
    <div className={styles.deskLayer} aria-hidden="true">
      {visibleImages.map((image) => (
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