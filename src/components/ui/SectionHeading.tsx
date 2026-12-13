import type { CSSProperties } from 'react';
import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  style?: CSSProperties;
}

export function SectionHeading({ eyebrow, title, style }: SectionHeadingProps) {
  return (
    <div style={style}>
      <span className={styles.eyebrow}>{eyebrow}</span>
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}
