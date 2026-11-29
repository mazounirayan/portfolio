'use client';

import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/lib/useReveal';
import Chapter from '../Chapter';
import Equalizer from './Equalizer';
import { usePlayer } from './PlayerProvider';
import styles from './Playlist.module.css';

const pad = (n: number) => String(n).padStart(2, '0');

export default function Playlist() {
  const root = useRef<HTMLElement>(null);
  const { tracks, current, playing, progress, play, toggle, prev, next, prefetch } = usePlayer();
  const [showMosaic, setShowMosaic] = useState(false);
  useReveal(root);

  // Charge les pochettes Deezer dès que la section approche de l'écran
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          prefetch();
          io.disconnect();
        }
      },
      { rootMargin: '800px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefetch]);

  const track = current === null ? null : tracks[current];
  const displayMosaic = track === null || showMosaic;

  const selectTrack = (i: number) => {
    setShowMosaic(false);
    play(i);
  };

  return (
    <section ref={root} id="playlist" className={styles.playlist} aria-labelledby="playlist-titre">
      <Chapter id="playlist-titre" title={['Ce que', 'j’écoute']} offset={1} />

      <div className={styles.layout}>
        {/* ---------- Lecteur pochettes réelles (mosaïque 3×3 au repos, pochette grand format à l'écoute) ---------- */}
        <div className={styles.deck} data-reveal>
          {displayMosaic ? (
            <div className={styles.mosaic} aria-label="Pochettes des neuf titres">
              {tracks.map((t, i) => (
                <button
                  key={`${t.artist}-${t.title}`}
                  type="button"
                  className={`${styles.tile} ${current === i ? styles.tileActive : ''}`}
                  onClick={() => selectTrack(i)}
                  aria-label={`Écouter ${t.title} de ${t.artist}`}
                >
                  {t.cover ? (
                    <img src={t.cover} alt={`${t.title} — ${t.artist}`} loading="lazy" />
                  ) : (
                    <span className={styles.tileFallback}>
                      <span className="mono">{pad(i + 1)}</span>
                      <span>{t.title}</span>
                    </span>
                  )}
                  <span className={styles.tileOverlay} aria-hidden="true">
                    {current === i && playing ? '❚❚' : '▶'}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.artworkWrap}>
              <button
                type="button"
                className={styles.artworkBtn}
                onClick={toggle}
                aria-label={playing ? 'Mettre en pause' : 'Reprendre la lecture'}
              >
                {track.cover ? (
                  <img src={track.cover} alt={`${track.title} — ${track.artist}`} className={styles.artworkImg} />
                ) : (
                  <span className={styles.artworkFallback}>{track.title}</span>
                )}
              </button>
              <button
                type="button"
                className={`mono ${styles.mosaicToggle}`}
                onClick={() => setShowMosaic(true)}
              >
                Grille 3×3
              </button>
            </div>
          )}

          <div className={styles.now}>
            <div className={styles.nowHead}>
              <div>
                <span className={`mono ${styles.nowStatus}`}>
                  {track ? (playing ? 'Lecture en cours' : 'En pause') : 'Sélection'}
                </span>
                <span className={styles.nowTitle}>{track ? track.title : 'Blues, jazz & Imagine Dragons'}</span>
                <span className={styles.nowArtist}>{track ? track.artist : 'Cliquez sur une pochette ou un titre'}</span>
              </div>

              <div className={styles.controls}>
                <button type="button" className={styles.ctrlBtn} onClick={prev} aria-label="Titre précédent">
                  ←
                </button>
                <button
                  type="button"
                  className={`${styles.ctrlBtn} ${styles.ctrlPlay}`}
                  onClick={() => {
                    setShowMosaic(false);
                    toggle();
                  }}
                  aria-label={playing ? 'Mettre en pause' : 'Lancer la lecture'}
                >
                  {playing ? '❚❚' : '▶'}
                </button>
                <button type="button" className={styles.ctrlBtn} onClick={next} aria-label="Titre suivant">
                  →
                </button>
              </div>
            </div>

            <span className={styles.bar} aria-hidden="true">
              <span style={{ transform: `scaleX(${current === null ? 0 : progress})` }} />
            </span>
          </div>
        </div>

        {/* ---------- Liste des titres avec miniatures ---------- */}
        <ol className={styles.credits}>
          {tracks.map((t, i) => {
            const isCurrent = current === i;
            return (
              <li key={`${t.artist}-${t.title}`} className={`${styles.row} ${isCurrent ? styles.current : ''}`} data-reveal>
                <button
                  type="button"
                  className={styles.rowBtn}
                  onClick={() => selectTrack(i)}
                  aria-pressed={isCurrent && playing}
                >
                  <span className={`mono ${styles.idx}`}>{isCurrent ? <Equalizer active={playing} /> : pad(i + 1)}</span>
                  <span className={styles.thumb} aria-hidden="true">
                    {t.cover ? <img src={t.cover} alt="" loading="lazy" /> : <span>{pad(i + 1)}</span>}
                  </span>
                  <span className={styles.trackMeta}>
                    <span className={styles.trackTitle}>{t.title}</span>
                    <span className={`mono ${styles.artist}`}>{t.artist}</span>
                  </span>
                  <span className={`mono ${styles.state}`}>
                    {t.status === 'loading' && isCurrent
                      ? '…'
                      : t.status === 'unavailable'
                        ? 'Indisponible'
                        : isCurrent && playing
                          ? 'Pause'
                          : 'Écouter'}
                  </span>
                </button>
                <a
                  href={t.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`mono ${styles.full}`}
                  aria-label={`Écouter ${t.title} en entier sur Deezer`}
                >
                  ↗
                </a>
              </li>
            );
          })}
        </ol>
      </div>

      <p className={`mono ${styles.credit}`}>Extraits de 30 secondes fournis par Deezer · ↗ pour écouter le titre en entier</p>
    </section>
  );
}
