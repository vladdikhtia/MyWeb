import styles from './ImageSlot.module.css';

interface ImageSlotProps {
  src?: string;
  alt: string;
  style?: React.CSSProperties;
}

/** Renders an image if `src` is provided, otherwise a labeled placeholder — drop a real screenshot in later via content.ts. */
export function ImageSlot({ src, alt, style }: ImageSlotProps) {
  return (
    <div className={styles.slot} style={style}>
      {src ? (
        <img className={styles.image} src={src} alt={alt} loading="lazy" />
      ) : (
        <div className={styles.placeholder}>{alt}</div>
      )}
    </div>
  );
}
