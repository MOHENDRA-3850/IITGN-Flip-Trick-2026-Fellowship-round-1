import { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

/**
 * Dual-element precision mathematical cursor:
 *  - Main precision reticle + luminous center dot (near-instant tracking)
 *  - Secondary atmospheric trailing ring (smooth rAF lerp interpolation)
 *  - Context states: default | button | coin | pressing + click ripple
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CustomCursor() {
  const mainRef = useRef(null);
  const trailRef = useRef(null);
  const rippleRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    document.body.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let mainX = -100;
    let mainY = -100;
    let trailX = -100;
    let trailY = -100;
    let visible = false;
    let rafId = null;

    const setHoverState = (el) => {
      const main = mainRef.current;
      const trail = trailRef.current;
      if (!main || !trail) return;

      const coinTarget = el?.closest?.('[data-cursor="coin"]');
      const btnTarget = el?.closest?.('button:not(:disabled), a, [data-cursor="button"]');

      main.dataset.mode = coinTarget ? 'coin' : btnTarget ? 'button' : 'default';
      trail.dataset.mode = coinTarget ? 'coin' : btnTarget ? 'button' : 'default';
    };

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        mainX = targetX;
        mainY = targetY;
        trailX = targetX;
        trailY = targetY;
        visible = true;
        if (mainRef.current) mainRef.current.style.opacity = '1';
        if (trailRef.current) trailRef.current.style.opacity = '1';
      }
      setHoverState(e.target);

      // Update specular highlight coordinates on hovered glass-card without React re-render
      const glassPanel = e.target?.closest?.('.glass-card');
      if (glassPanel) {
        const rect = glassPanel.getBoundingClientRect();
        const xPct = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
        const yPct = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
        glassPanel.style.setProperty('--mx', `${xPct}%`);
        glassPanel.style.setProperty('--my', `${yPct}%`);
      }
    };

    const onDown = (e) => {
      if (mainRef.current) mainRef.current.dataset.pressed = 'true';
      if (trailRef.current) trailRef.current.dataset.pressed = 'true';

      const ripple = rippleRef.current;
      if (ripple) {
        ripple.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        ripple.classList.remove(styles.rippleActive);
        // Trigger reflow once to restart the CSS ripple cleanly
        void ripple.offsetWidth;
        ripple.classList.add(styles.rippleActive);
      }
    };

    const onUp = () => {
      if (mainRef.current) mainRef.current.dataset.pressed = 'false';
      if (trailRef.current) trailRef.current.dataset.pressed = 'false';
    };

    const onLeave = () => {
      visible = false;
      if (mainRef.current) mainRef.current.style.opacity = '0';
      if (trailRef.current) trailRef.current.style.opacity = '0';
    };

    const tick = () => {
      mainX += (targetX - mainX) * 0.45;
      mainY += (targetY - mainY) * 0.45;
      trailX += (targetX - trailX) * 0.14;
      trailY += (targetY - trailY) * 0.14;

      if (mainRef.current) {
        mainRef.current.style.transform = `translate3d(${mainX}px, ${mainY}px, 0)`;
      }
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div
        ref={trailRef}
        className={styles.trail}
        data-mode="default"
        aria-hidden="true"
      />
      <div
        ref={mainRef}
        className={styles.main}
        data-mode="default"
        aria-hidden="true"
      >
        <span className={styles.reticle} />
        <span className={styles.core} />
      </div>
      <div ref={rippleRef} className={styles.ripple} aria-hidden="true" />
    </>
  );
}
