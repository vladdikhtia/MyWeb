import { site } from '../../../data/site';
import { revealStyle, useRevealOnScroll } from '../../../hooks/useRevealOnScroll';
import { useCopyToClipboard } from '../../../hooks/useCopyToClipboard';
import { SectionHeading } from '../../ui/SectionHeading';
import { Button } from '../../ui/Button';
import styles from './Contact.module.css';

export function Contact() {
  const [ref, visible] = useRevealOnScroll<HTMLElement>();
  const { copied, copy } = useCopyToClipboard();

  return (
    <section id="contact-section" className={styles.section} ref={ref}>
      <div style={revealStyle(visible, 0)}>
        <SectionHeading eyebrow="04 — CONTACT" title="Let's talk" />
        <p className={styles.subtitle}>Feel free to reach out for a chat about mobile engineering.</p>
      </div>

      <div className={styles.buttons} style={revealStyle(visible, 150)}>
        <Button as="a" href={site.linkedinUrl} target="_blank" rel="noopener" size="lg">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23h-4V8z" />
          </svg>
          LinkedIn
        </Button>
        <Button as="button" variant="secondary" size="lg" onClick={() => copy(site.email)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 4h16v16H4z" />
            <path d="m22 6-10 7L2 6" />
          </svg>
          {copied ? 'Copied!' : site.email}
        </Button>
      </div>

      <div className={styles.footer}>
        <span>{site.location}</span>
        <span>© {new Date().getFullYear()} {site.name}</span>
      </div>
    </section>
  );
}
