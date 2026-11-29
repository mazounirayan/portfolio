'use client';

import { useRef, useState } from 'react';
import { useReveal } from '@/lib/useReveal';
import { screens, trips } from '@/content/interests';
import Chapter from './Chapter';
import EuropeMap from './EuropeMap';
import styles from './Interests.module.css';

const cityCount = trips.reduce((n, t) => n + t.cities.length, 0);

export default function Interests() {
  const root = useRef<HTMLElement>(null);
  // Séparer le voyage verrouillé au clic de l'aperçu au survol évite qu'un clic ne désactive le survol
  const [locked, setLocked] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = locked ?? hovered;
  useReveal(root);

  const toggleLock = (i: number | null) => {
    setLocked((prev) => (i === null || prev === i ? null : i));
    if (i === null) setHovered(null);
  };

  return (
    <section ref={root} id="hors-cadre" className={styles.interests} aria-labelledby="hors-cadre-titre">
      <Chapter id="hors-cadre-titre" title={['En dehors', 'du code']} offset={1} />

      {/* ---------- Voyages : liste des itinéraires + carte qui zoome ---------- */}
      <div className={styles.travel}>
        <div className={styles.travelSide}>
          <div className={styles.intro} data-reveal>
            <h3>
              {cityCount} villes,
              <br />
              {trips.length} voyages.
            </h3>
            <p>Cliquez sur un voyage pour zoomer sur son itinéraire en Europe.</p>
          </div>

          <ol className={styles.trips} onMouseLeave={() => setHovered(null)} data-reveal>
            {trips.map((t, i) => {
              const isSelected = locked === i;
              const isActive = active === i;
              return (
                <li key={t.name}>
                  <button
                    type="button"
                    className={`${styles.tripRow} ${isActive ? styles.tripOn : ''}`}
                    aria-pressed={isSelected}
                    onMouseEnter={() => {
                      if (locked === null) setHovered(i);
                    }}
                    onFocus={() => {
                      if (locked === null) setHovered(i);
                    }}
                    onClick={() => toggleLock(i)}
                  >
                    <span className={`mono ${styles.tripYear}`}>{t.year ?? '—'}</span>
                    <span className={styles.tripName}>{t.name}</span>
                    <span className={styles.tripCities}>
                      {t.cities.map((c, j) => (j === 0 ? c.city : `${c.via === 'vol' ? ' ✈ ' : ' → '}${c.city}`)).join('')}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className={styles.mapWrap} data-reveal>
          <EuropeMap active={active} onActivate={toggleLock} />
        </div>
      </div>

      {/* ---------- Écrans ---------- */}
      <div className={styles.screens}>
        <div data-reveal>
          <h3 className={styles.listTitle}>Jeux vidéo</h3>
          <ul className={styles.titles}>
            {screens.games.map((g) => (
              <li key={g}>
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h3 className={styles.listTitle}>Séries</h3>
          <ul className={styles.titles}>
            {screens.series.map((s) => (
              <li key={s}>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
