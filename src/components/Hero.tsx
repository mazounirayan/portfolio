'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { assetPath } from '@/lib/asset';
import { prefersReducedMotion } from '@/lib/motion';
import { profile } from '@/content/profile';
import Ring from './Ring';
import ScrollCue from './ScrollCue';
import styles from './Hero.module.css';

const NAV = [
  { href: '#portail', label: 'Parcours' },
  { href: '#travaux', label: 'Expérience' },
  { href: '#projets', label: 'Projets' },
  // { href: '#photos', label: 'Photos' }, // Masqué momentanément en attendant les vrais tirages
  { href: '#contact', label: 'Contact' },
];

function Letters({ word, className }: { word: string; className?: string }) {
  return (
    <span className={`line-mask ${className ?? ''}`} aria-hidden="true">
      {word.split('').map((ch, i) => (
        <span key={i} className={styles.letter}>
          {ch}
        </span>
      ))}
    </span>
  );
}

/** `clone` : copie statique du premier écran (conservée pour compatibilité) */
export default function Hero({ clone = false }: { clone?: boolean }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || clone) return;
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      el.dataset.state = 'in';
      if (!reduced) {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .fromTo(`.${styles.letter}`, { yPercent: 105, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.0, stagger: 0.025 })
          .fromTo(`.${styles.visual}`, { scale: 0.9, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.1 }, 0.08)
          .fromTo(`.${styles.fade}`, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.06 }, 0.25);

        // En quittant le hero : parallaxe douce sans couper les éléments
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
          .to(`.${styles.name}`, { yPercent: -14, ease: 'none' }, 0)
          .to(`.${styles.visual} [data-ring-dial]`, { rotate: 45, svgOrigin: '200 200', ease: 'none' }, 0)
          .to(`.${styles.fadeOut}`, { autoAlpha: 0, ease: 'none' }, 0);
      }

      // L'arc de l'anneau suit la progression dans toute la page
      gsap.to(`.${styles.visual} [data-ring]`, {
        '--p': 1,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.6, refreshPriority: -1 },
      });
    }, el);

    return () => ctx.revert();
  }, [clone]);

  const Title = clone ? 'div' : 'h1';

  return (
    <header
      ref={root}
      className={styles.hero}
      data-state={clone ? 'in' : 'pre'}
      id={clone ? undefined : 'top'}
      aria-hidden={clone || undefined}
      inert={clone || undefined}
      data-hero-clone={clone || undefined}
    >
      <nav className={`${styles.nav} ${styles.fade}`} aria-label="Navigation principale">
        <a href="#top" className={`mono ${styles.mark}`}>
          R—M
        </a>
        <ul>
          {NAV.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="mono">
                {n.label}
              </a>
            </li>
          ))}
          <li className={styles.navCvItem}>
            <a href={assetPath(profile.cvPath)} download className={`mono ${styles.navCv}`}>
              CV ↓
            </a>
          </li>
        </ul>
      </nav>

      <div className={styles.stage}>
        <div className={styles.content}>
          <Title className={styles.name}>
            {!clone && <span className="visually-hidden">{profile.name}</span>}
            <Letters word={profile.firstName} />
            <Letters word={profile.lastName} className={styles.last} />
          </Title>

          <div className={`${styles.meta} ${styles.fadeOut}`}>
            <p className={`${styles.role} ${styles.fade}`}>{profile.role}</p>
            <p className={`${styles.intro} ${styles.fade}`}>{profile.intro}</p>
            <p className={`${styles.availability} ${styles.fade}`}>{profile.availability}</p>
          </div>

          <div className={`${styles.actions} ${styles.fade} ${styles.fadeOut}`}>
            <a href="#contact" className={styles.ctaPrimary}>
              Me contacter
            </a>
            <a href={assetPath(profile.cvPath)} download className={styles.ctaSecondary}>
              Télécharger le CV <span aria-hidden="true">↓</span>
            </a>
            <ScrollCue target="#portail" label="Parcours" className={styles.scrollCue} />
          </div>
        </div>

        <div className={styles.visual}>
          <Ring progress={clone ? 1 : 0.12} photoSrc={assetPath(profile.photo)} />
        </div>
      </div>
    </header>
  );
}
