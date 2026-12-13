import type { Project } from '../../../data/types';
import { revealStyle } from '../../../hooks/useRevealOnScroll';
import { useCarousel } from '../../../hooks/useCarousel';
import { Button } from '../../ui/Button';
import { ImageSlot } from '../../ui/ImageSlot';
import styles from './Projects.module.css';

interface ProjectCardProps {
  project: Project;
  index: number;
  visible: boolean;
}

const CARD_STAGGER = 150;

function AppStoreIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.2-52.3.8-107.9 41.5-107.9 124.2 0 24.6 4.5 50 13.5 76.2 12 33.9 55.1 117 100.2 115.6 23.5-.6 40.1-16.8 70.7-16.8 29.7 0 45 16.8 71.2 16.8 45.5-.7 84.5-76.3 96-110.3-61.1-28.8-63.9-84.5-44.1-77.8zM255.7 60.5c14.5-17.5 24.3-41.9 21.6-66.5-20.9 1.5-46.4 14.5-61.8 32.4-13.9 15.9-25.9 41-22.6 65 22.9 1.8 44.2-10.5 62.8-30.9z" />
    </svg>
  );
}

export function ProjectCard({ project, index, visible }: ProjectCardProps) {
  const { active, goTo, next, prev } = useCarousel(project.images.length);

  return (
    <div className={styles.card} style={revealStyle(visible, index * CARD_STAGGER)}>
      <div className={styles.carousel}>
        {project.images.map((image, i) => (
          <ImageSlot
            key={image.alt}
            src={image.src}
            alt={image.alt}
            style={{
              transform: `translateX(${(i - active) * 100}%)`,
              transition: 'transform .5s cubic-bezier(.16,1,.3,1)',
            }}
          />
        ))}

        {project.images.length > 1 && (
          <>
            <button className={`${styles.arrow} ${styles.arrowLeft}`} onClick={prev} aria-label="Previous screenshot">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button className={`${styles.arrow} ${styles.arrowRight}`} onClick={next} aria-label="Next screenshot">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
            <div className={styles.dots}>
              {project.images.map((image, i) => (
                <button
                  key={image.alt}
                  onClick={() => goTo(i)}
                  aria-label="Go to screenshot"
                  className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className={styles.info}>
        <h3 className={styles.projectTitle}>{project.name}</h3>
        <div className={styles.projectType}>{project.type}</div>
        <p className={styles.projectDesc}>{project.description}</p>
        <div className={styles.links}>
          {project.appStoreUrl ? (
            <Button as="a" href={project.appStoreUrl} target="_blank" rel="noopener" size="sm">
              <AppStoreIcon />
              App Store
            </Button>
          ) : (
            <span className={styles.comingSoon}>
              <AppStoreIcon />
              Coming to the App Store
            </span>
          )}
          <Button as="a" href={project.privacyUrl} target="_blank" rel="noopener" variant="secondary" size="sm">
            Privacy Policy
          </Button>
        </div>
      </div>
    </div>
  );
}
