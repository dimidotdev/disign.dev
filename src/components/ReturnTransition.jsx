import { useEffect, useRef } from 'react';

import ScrollExpand from './ScrollExpand.jsx';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function ReturnTransition({ phase, media, onCovered, onComplete }) {
  const expandRef = useRef(null);
  const completionRef = useRef(false);

  useEffect(() => {
    if (phase !== 'returning') return undefined;
    completionRef.current = false;
    const fallback = window.setTimeout(() => {
      if (completionRef.current) return;
      completionRef.current = true;
      onCovered();
    }, 1040);
    return () => window.clearTimeout(fallback);
  }, [onCovered, phase]);

  useEffect(() => {
    if (phase !== 'contracting') return undefined;

    let frame = 0;
    let startedAt = 0;
    let finished = false;
    const duration = 1680;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const finish = () => {
      if (finished) return;
      finished = true;
      if (frame) window.cancelAnimationFrame(frame);
      expandRef.current?.setProgress(0);
      onComplete();
    };

    const tick = timestamp => {
      if (!startedAt) startedAt = timestamp;
      const elapsed = timestamp - startedAt;
      const progress = 1 - clamp(elapsed / duration, 0, 1);
      expandRef.current?.setProgress(progress);
      if (progress > 0) frame = window.requestAnimationFrame(tick);
      else finish();
    };

    const finishWhenHidden = () => {
      if (document.hidden) finish();
    };
    const finishOnMotionChange = event => {
      if (event.matches) finish();
    };
    const finishOnIntent = () => finish();
    const finishOnKey = event => {
      if (['Escape', 'Enter', ' ', 'ArrowDown', 'PageDown', 'End'].includes(event.key)) finish();
    };

    reduceMotion.addEventListener?.('change', finishOnMotionChange);
    document.addEventListener('visibilitychange', finishWhenHidden);
    window.addEventListener('wheel', finishOnIntent, { passive: true });
    window.addEventListener('touchstart', finishOnIntent, { passive: true });
    window.addEventListener('pointerdown', finishOnIntent, { passive: true });
    window.addEventListener('keydown', finishOnKey);
    frame = window.requestAnimationFrame(tick);

    return () => {
      finished = true;
      if (frame) window.cancelAnimationFrame(frame);
      reduceMotion.removeEventListener?.('change', finishOnMotionChange);
      document.removeEventListener('visibilitychange', finishWhenHidden);
      window.removeEventListener('wheel', finishOnIntent);
      window.removeEventListener('touchstart', finishOnIntent);
      window.removeEventListener('pointerdown', finishOnIntent);
      window.removeEventListener('keydown', finishOnKey);
    };
  }, [onComplete, phase]);

  return (
    <section
      className={`return-layer return-layer--${phase}`}
      aria-hidden="true"
      onAnimationEnd={event => {
        if (phase !== 'returning' || event.target !== event.currentTarget || completionRef.current) return;
        completionRef.current = true;
        onCovered();
      }}
    >
      <ScrollExpand
        ref={expandRef}
        src={media.src}
        srcSet={media.srcSet}
        sizes={media.sizes}
        alt=""
        startWidth={48}
        startHeight={58}
        compactStartWidth={78}
        compactStartHeight={54}
        startRadius={0}
        endRadius={0}
        mediaZoom={1.16}
        overlayScrim={0}
        progress={1}
      />
    </section>
  );
}
