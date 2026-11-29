'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { tripView, visibleLabels } from '@/lib/mapView';
import { prefersReducedMotion } from '@/lib/motion';
import { trips, type City } from '@/content/interests';
import styles from './EuropeMap.module.css';

const W = 160;
const H = 110;
const pt = (c: City) => ({ x: (c.x / 100) * W, y: (c.y / 100) * H });

// Silhouettes géographiques d'Europe projetées dans le repère lon -11..21 → x 0..160, lat 57..35 → y 0..110
const EUROPE_LANDMASSES = [
  'M 9.5 91.5 L 10 100 L 18 101 L 28 104.5 L 33 101.5 L 45 99 L 52.5 93.5 L 55 86 L 66 78 L 73 73 L 82 68.5 L 92 67 L 99.5 63 L 105 68 L 116 76 L 126 81 L 133.5 95 L 138 92 L 136 86 L 147 84.5 L 134 76 L 122.5 67 L 116.5 58 L 124 57 L 127 63 L 137 67.5 L 146 73 L 152.5 80 L 160 88 L 160 10 L 148 13 L 133 15 L 115 14.5 L 106 11 L 106 0 L 96 7.5 L 97.5 17 L 89 19 L 77.5 23 L 65 30 L 54 34 L 47 37 L 32.5 43 L 43 48 L 49 57.5 L 46 67 L 40 68 L 24 68 L 9 70 L 11.5 79.5 Z',
  'M 27.5 34.5 L 44 32.5 L 61.5 29.5 L 63.5 21.5 L 54 14.5 L 46 8 L 40 5 L 35 0 L 27.5 5 L 31 15 L 35 20 L 31 25 L 35 30 Z',
  'M 5 26 L 15 27.5 L 24 24 L 25 14 L 22 10 L 12.5 9 L 5 17.5 Z',
  'M 117.5 95 L 133 94 L 130.5 101.5 L 122 98.5 Z',
  'M 96.5 79 L 103.5 80 L 103 90 L 97 89.5 Z',
  'M 102 70 L 102.5 78 L 98 77 L 99 72 Z',
];

type Segment = { d: string; flight: boolean };

// Itinéraire d'un voyage : un arc par étape ; les vols sont plus bombés et en pointillés
function segments(cities: City[]): Segment[] {
  const p = cities.map(pt);
  return p.slice(1).map((c, i) => {
    const prev = p[i];
    const flight = cities[i + 1].via === 'vol';
    const bend = flight ? 0.35 : 0.25;
    const mx = (prev.x + c.x) / 2;
    const my = (prev.y + c.y) / 2 - Math.hypot(c.x - prev.x, c.y - prev.y) * bend;
    return { d: `M ${prev.x} ${prev.y} Q ${mx} ${my} ${c.x} ${c.y}`, flight };
  });
}

type Props = {
  active: number | null;
  onActivate: (i: number | null) => void;
};

// Carte d'Europe : tous les trajets sont visibles dès le rendu (sans ScrollTrigger fragile),
// seul le voyage sélectionné se retrace proprement au zoom.
export default function EuropeMap({ active, onActivate }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const view = tripView(active === null ? [] : trips[active].cities);
  const shown = active === null ? [] : visibleLabels(trips[active].cities, view.s);

  useEffect(() => {
    const el = root.current;
    if (!el || active === null || prefersReducedMotion()) return;
    const group = el.querySelector(`[data-trip-routes="${active}"]`);
    if (!group) return;

    const paths = Array.from(group.querySelectorAll<SVGPathElement>('path'));
    const tl = gsap.timeline({ delay: 0.18 });

    paths.forEach((path) => {
      if (path.dataset.flight) {
        tl.fromTo(path, { opacity: 0 }, { opacity: 0.85, duration: 0.25, ease: 'power2.out' });
        return;
      }
      const len = path.getTotalLength();
      tl.fromTo(
        path,
        { strokeDasharray: `${len}`, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.22, ease: 'power2.out' },
      );
    });

    return () => {
      tl.kill();
      // Remet chaque segment intégralement visible pour qu'aucun trait ne reste bloqué
      paths.forEach((path) => {
        path.style.strokeDasharray = '';
        path.style.strokeDashoffset = '';
        path.style.opacity = '';
      });
    };
  }, [active]);

  return (
    <div ref={root} className={styles.map} data-zoomed={active !== null || undefined}>
      {active !== null && (
        <button type="button" className={`mono ${styles.reset}`} onClick={() => onActivate(null)}>
          Vue globale ↺
        </button>
      )}

      <div
        className={styles.camera}
        style={{ transform: `translate(${view.tx}%, ${view.ty}%) scale(${view.s})`, ['--inv' as string]: 1 / view.s }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`m${i}`} x1={i * 25 + 5} y1="0" x2={i * 25 + 5} y2={H} className={styles.grid} />
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <line key={`p${i}`} x1="0" y1={i * 25 + 5} x2={W} y2={i * 25 + 5} className={styles.grid} />
          ))}
          <g className={styles.landGroup}>
            {EUROPE_LANDMASSES.map((d, i) => (
              <path key={i} d={d} className={styles.land} />
            ))}
          </g>
          {trips.map((t, i) => (
            <g key={t.name} data-trip-routes={i} className={active !== null && active !== i ? styles.dim : ''}>
              {segments(t.cities).map((seg, j) => (
                <path
                  key={j}
                  d={seg.d}
                  className={seg.flight ? styles.flight : styles.route}
                  data-flight={seg.flight || undefined}
                />
              ))}
            </g>
          ))}
        </svg>

        {trips.map((t, ti) => {
          const isActive = active === ti;
          const dim = active !== null && !isActive;
          const anchor = t.name === 'Andalousie & Italie' ? t.cities[3] : t.cities[0];
          return (
            <div key={t.name} className={`${styles.trip} ${dim ? styles.dim : ''}`}>
              <span
                className={`mono ${styles.tripLabel} ${active !== null ? styles.hidden : ''}`}
                style={{ left: `${anchor.x}%`, top: `${anchor.y}%` }}
                aria-hidden="true"
              >
                {t.name}
              </span>
              {t.cities.map((c, ci) => (
                <span key={c.city} className={styles.city} style={{ left: `${c.x}%`, top: `${c.y}%` }}>
                  <button
                    type="button"
                    className={styles.dot}
                    aria-label={`${c.city}, ${c.country} — voyage ${t.name}${t.year ? `, ${t.year}` : ''}`}
                    onClick={() => onActivate(ti)}
                  />
                  <span
                    className={`${styles.label} ${styles[c.side ?? 'right']} ${isActive && shown[ci] ? styles.on : ''}`}
                    aria-hidden="true"
                  >
                    {c.city}
                  </span>
                </span>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
