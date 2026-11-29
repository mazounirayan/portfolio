'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.css';

type Mode = 'default' | 'link' | 'lens';

// Curseur personnalisé : uniquement sur souris réelle (masqué au premier contact tactile)
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>('default');
  const [label, setLabel] = useState('');
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const isNarrow = window.matchMedia('(max-width: 820px)');
    const sync = () => setEnabled(fine.matches && !isNarrow.matches);
    sync();
    fine.addEventListener('change', sync);
    isNarrow.addEventListener('change', sync);
    return () => {
      fine.removeEventListener('change', sync);
      isNarrow.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      return;
    }

    const target = { x: -100, y: -100 };
    const pos = { ...target };
    let raf = 0;

    const onTouch = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        document.documentElement.classList.remove('has-cursor');
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') {
        setVisible(false);
        document.documentElement.classList.remove('has-cursor');
        return;
      }
      document.documentElement.classList.add('has-cursor');
      setVisible(true);
      target.x = e.clientX;
      target.y = e.clientY;
      if (pos.x < 0) {
        pos.x = target.x;
        pos.y = target.y;
      }
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
    };

    const onLeave = () => setVisible(false);

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button');
      if (!el) {
        setMode('default');
        setLabel('');
        return;
      }
      if (el.dataset.cursor === 'lens') {
        setMode('lens');
        setLabel(el.dataset.cursorLabel || '');
      } else {
        setMode('link');
        setLabel('');
      }
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('pointerdown', onTouch, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointerdown', onTouch);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <>
      <div ref={ring} className={`${styles.ring} ${styles[mode]}`} aria-hidden="true">
        <span className={styles.ringInner}>{label && <span className={styles.label}>{label}</span>}</span>
      </div>
      <div ref={dot} className={styles.dot} aria-hidden="true" />
    </>
  );
}
