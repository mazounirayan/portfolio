'use client';

import { useRef, useState } from 'react';
import { assetPath } from '@/lib/asset';
import { useReveal } from '@/lib/useReveal';
import { profile } from '@/content/profile';
import Chapter from './Chapter';
import styles from './Contact.module.css';

async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback ci-dessous si la permission clipboard est bloquée
    }
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export default function Contact() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  useReveal(root);

  const copy = async () => {
    const ok = await copyText(profile.email);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } else {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section ref={root} id="contact" className={styles.contact} aria-labelledby="contact-titre">
      <Chapter id="contact-titre" title={['Me', 'contacter']} offset={1} />

      <p className={styles.availability} data-reveal>
        {profile.availability} Écrivez-moi directement pour échanger sur un poste ou un projet.
      </p>

      <div className={styles.mail} data-reveal>
        <a href={`mailto:${profile.email}`} className={styles.address}>
          {profile.email}
        </a>
        <button
          type="button"
          className={`mono ${styles.copy} ${copied ? styles.copied : ''}`}
          onClick={copy}
          aria-live="polite"
        >
          {copied ? 'Copié ✓' : 'Copier'}
        </button>
      </div>

      <ul className={styles.links} data-reveal>
        <li>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li>
          <a href={assetPath(profile.cvPath)} download>
            Télécharger le CV <span aria-hidden="true">↓</span>
          </a>
        </li>
      </ul>

      <footer className={styles.footer}>
        <p className="mono">© 2026 {profile.name} · {profile.role}</p>
        <p className={styles.tagline}>{profile.tagline}</p>
        <a href="#top" className="mono">
          Revenir au début ↑
        </a>
      </footer>
    </section>
  );
}
