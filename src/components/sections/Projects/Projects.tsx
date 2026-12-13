import { projects } from '../../../data/content';
import { revealStyle, useRevealOnScroll } from '../../../hooks/useRevealOnScroll';
import { SectionHeading } from '../../ui/SectionHeading';
import { ProjectCard } from './ProjectCard';
import styles from './Projects.module.css';

export function Projects() {
  const [ref, visible] = useRevealOnScroll<HTMLElement>();

  return (
    <section id="projects-section" className={styles.section} ref={ref}>
      <SectionHeading eyebrow="03 — PROJECTS" title="What I'm building" style={revealStyle(visible, 0)} />

      <div className={styles.list}>
        {projects.map((project, i) => (
          <ProjectCard key={project.name} project={project} index={i} visible={visible} />
        ))}
      </div>
    </section>
  );
}
