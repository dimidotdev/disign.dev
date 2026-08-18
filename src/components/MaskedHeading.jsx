import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';

import './MaskedHeading.css';

// Adapted from React Bits' MaskedHeading. This version keeps the live text,
// uses a local responsive image, and limits motion to a slow autonomous drift.
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function MaskedHeading({
  text,
  src,
  srcSet,
  sizes,
  tag = 'span',
  fillScale = 1.48,
  drift = 18,
  brightness = 1,
  saturation = 1,
  grayscale = false,
  objectPosition = '50% 50%',
  projectionRef,
  enabled = true,
  className = '',
}) {
  const rootRef = useRef(null);
  const measureRef = useRef(null);
  const mediaRef = useRef(null);
  const wordRefs = useRef([]);
  const baselineRefs = useRef([]);
  const glyphRefs = useRef([]);
  const [failed, setFailed] = useState(false);
  const clipId = `masked-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const words = useMemo(() => String(text).split(/\s+/).filter(Boolean), [text]);

  const place = useCallback((x = 0, y = 0) => {
    const root = rootRef.current;
    const media = mediaRef.current;
    if (!root || !media) return;

    const projection = projectionRef?.current || root;
    const rootRect = root.getBoundingClientRect();
    const projectionRect = projection.getBoundingClientRect();
    const scaleX = rootRect.width / Math.max(1, root.offsetWidth);
    const scaleY = rootRect.height / Math.max(1, root.offsetHeight);
    const planeWidth = projectionRect.width / Math.max(scaleX, 0.001);
    const planeHeight = projectionRect.height / Math.max(scaleY, 0.001);
    const localX = x / Math.max(scaleX, 0.001);
    const localY = y / Math.max(scaleY, 0.001);
    const maxX = Math.max(0, ((fillScale - 1) / 2) * planeWidth);
    const maxY = Math.max(0, ((fillScale - 1) / 2) * planeHeight);

    media.style.left = `${((projectionRect.left - rootRect.left) / Math.max(scaleX, 0.001)).toFixed(2)}px`;
    media.style.top = `${((projectionRect.top - rootRect.top) / Math.max(scaleY, 0.001)).toFixed(2)}px`;
    media.style.width = `${planeWidth.toFixed(2)}px`;
    media.style.height = `${planeHeight.toFixed(2)}px`;
    media.style.transform = `translate3d(${clamp(localX, -maxX, maxX).toFixed(2)}px, ${clamp(localY, -maxY, maxY).toFixed(2)}px, 0) scale(${fillScale})`;
    media.style.filter = `brightness(${brightness}) saturate(${saturation})${grayscale ? ' grayscale(1)' : ''}`;
  }, [brightness, fillScale, grayscale, projectionRef, saturation]);

  const sync = useCallback(() => {
    const measure = measureRef.current;
    if (!measure) return;
    const styles = window.getComputedStyle(measure);

    wordRefs.current.forEach((word, index) => {
      const baseline = baselineRefs.current[index];
      const glyph = glyphRefs.current[index];
      if (!word || !baseline || !glyph) return;
      glyph.setAttribute('x', `${word.offsetLeft}`);
      glyph.setAttribute('y', `${baseline.offsetTop}`);
      glyph.style.fontFamily = styles.fontFamily;
      glyph.style.fontSize = styles.fontSize;
      glyph.style.fontWeight = styles.fontWeight;
      glyph.style.fontStyle = styles.fontStyle;
      glyph.style.letterSpacing = styles.letterSpacing;
    });

    place();
  }, [place]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    sync();
    const observer = new ResizeObserver(sync);
    observer.observe(root);
    if (projectionRef?.current && projectionRef.current !== root) {
      observer.observe(projectionRef.current);
    }
    document.fonts?.ready.then(sync).catch(() => {});
    return () => observer.disconnect();
  }, [projectionRef, sync, words]);

  useEffect(() => setFailed(false), [src]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = performance.now();
    let clock = 0;

    const tick = now => {
      const delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += delta;
      place(
        Math.sin(clock * 0.1) * drift,
        Math.cos(clock * 0.075) * drift * 0.55,
      );
      frame = window.requestAnimationFrame(tick);
    };

    const update = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      place();
      if (enabled && !failed && !motion.matches) {
        last = performance.now();
        frame = window.requestAnimationFrame(tick);
      }
    };

    update();
    motion.addEventListener?.('change', update);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      motion.removeEventListener?.('change', update);
    };
  }, [drift, enabled, failed, place]);

  const Tag = tag;

  return (
    <Tag
      ref={rootRef}
      className={`masked-heading${failed ? ' masked-heading--failed' : ''}${className ? ` ${className}` : ''}`}
    >
      <span ref={measureRef} className="masked-heading__measure">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            ref={element => { wordRefs.current[index] = element; }}
            className="masked-heading__word"
          >
            {word}
            <i
              ref={element => { baselineRefs.current[index] = element; }}
              className="masked-heading__baseline"
            />
            {index < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>

      <svg className="masked-heading__defs" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
            {words.map((word, index) => (
              <text
                key={`${word}-${index}`}
                ref={element => { glyphRefs.current[index] = element; }}
              >
                {word}
              </text>
            ))}
          </clipPath>
        </defs>
      </svg>

      <span className="masked-heading__reveal" aria-hidden="true">
        <span className="masked-heading__clip" style={{ clipPath: `url(#${clipId})` }}>
          <span ref={mediaRef} className="masked-heading__media">
            <img
              className="masked-heading__source"
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt=""
              draggable="false"
              decoding="async"
              style={{ objectPosition }}
              onError={() => setFailed(true)}
            />
          </span>
        </span>
      </span>
    </Tag>
  );
}
