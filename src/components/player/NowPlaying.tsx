'use client';

import { useState } from 'react';
import { usePlayer } from './PlayerProvider';
import Equalizer from './Equalizer';
import styles from './NowPlaying.module.css';

// Pastille audio discrète : compacte au repos, dépliable pendant l'écoute pour ne jamais masquer le contenu
export default function NowPlaying() {
  const { tracks, current, playing, toggle, next } = usePlayer();
  const [minimized, setMinimized] = useState(false);
  const track = current === null ? null : tracks[current];
  const unavailable = track?.status === 'unavailable';

  // Au repos (aucun titre lancé) ou replié : bouton discret qui ne gêne ni le Hero ni le mobile
  if (!track || minimized) {
    return (
      <div className={`${styles.pill} ${styles.compact}`} role="region" aria-label="Lecteur audio">
        <button
          type="button"
          className={styles.compactBtn}
          onClick={() => {
            if (!track) toggle();
            else setMinimized(false);
          }}
          aria-label={track ? 'Afficher le lecteur audio' : 'Lancer la playlist'}
          title={track ? `${track.title} · ${track.artist}` : 'Lancer la playlist'}
        >
          <Equalizer active={playing} />
          <span className={`mono ${styles.compactLabel}`}>{playing ? 'En cours' : 'Playlist'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className={styles.pill} role="region" aria-label="Lecteur audio">
      <button type="button" className={styles.main} onClick={toggle} aria-label={playing ? 'Mettre en pause' : 'Reprendre la lecture'}>
        <Equalizer active={playing} />
        <span className={styles.text}>
          <span className="mono">{playing ? 'En cours' : 'En pause'}</span>
          <span className={styles.title}>{unavailable ? `${track.title} — extrait indisponible` : `${track.title} · ${track.artist}`}</span>
        </span>
      </button>
      <button type="button" className={`mono ${styles.next}`} onClick={next} aria-label="Titre suivant">
        →
      </button>
      <button type="button" className={`mono ${styles.collapse}`} onClick={() => setMinimized(true)} aria-label="Réduire le lecteur">
        −
      </button>
    </div>
  );
}
