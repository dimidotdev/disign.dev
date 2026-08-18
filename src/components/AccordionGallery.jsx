import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './AccordionGallery.css';

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const AccordionGallery = ({
  items,
  defaultIndex = 1,
  restIndex = 0,
  accentColor = '#ffffff',
  overlayColor = '#000000',
  textColor = '#ffffff',
  height = 460,
  gap = 12,
  compactGap,
  radius = 0,
  expandRatio = 0.56,
  compactExpandRatio,
  panelWeights,
  orientation = 'horizontal',
  duration = 0.7,
  ease = 'power3.out',
  parallax = 0.42,
  tilt = 3,
  stagger = 0.05,
  trigger = 'hover',
  showLabels = true,
  grayscale = true,
  responsive = true,
  interactive = true,
  lockedId,
  onSelect,
  className = '',
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const triggerRefs = useRef([]);
  const mediaRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const timelineRef = useRef(null);
  const mediaSizeRef = useRef(320);
  const firstRunRef = useRef(true);
  const activeAtPointerDownRef = useRef(null);
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' && responsive
      ? window.matchMedia('(max-width: 32.5rem)').matches
      : false,
  );

  const count = items.length;
  const vertical = orientation === 'vertical';
  const resolvedRestIndex = clamp(restIndex, 0, Math.max(0, count - 1));
  const lockedIndex = lockedId == null
    ? -1
    : items.findIndex(item => item.id === lockedId);
  const resolvedGap = compact && compactGap != null ? compactGap : gap;
  const resolvedRatio = compact && compactExpandRatio != null
    ? compactExpandRatio
    : expandRatio;
  const [active, setActive] = useState(() => clamp(defaultIndex, 0, Math.max(0, count - 1)));
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!responsive) return undefined;
    const query = window.matchMedia('(max-width: 32.5rem)');
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, [responsive]);

  useEffect(() => {
    setActive(current => clamp(current, 0, Math.max(0, count - 1)));
  }, [count]);

  useEffect(() => {
    if (!interactive || trigger !== 'hover' || lockedIndex < 0) return;
    setActive(lockedIndex);
  }, [interactive, lockedIndex, trigger]);

  const applyLayout = useCallback(
    animate => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const ratio = clamp(resolvedRatio, 0.2, 0.96);
      const weights = panels.map((_, index) => Math.max(0.01, Number(panelWeights?.[index]) || 1));
      const inactiveWeight = weights.reduce(
        (total, weight, index) => total + (index === active ? 0 : weight),
        0,
      );
      const grow = count > 1 ? (ratio * inactiveWeight) / (1 - ratio) : 1;
      const durationValue = animate && !reducedMotion ? duration : 0;
      const mediaSize = mediaSizeRef.current;

      timelineRef.current?.kill();
      const timeline = gsap.timeline();

      panels.forEach((panel, index) => {
        if (!panel) return;
        const isActive = index === active;
        const mediaElement = mediaRefs.current[index];
        const bar = barRefs.current[index];
        const text = textRefs.current[index];
        const rotation = isActive ? 0 : index < active ? tilt : -tilt;
        const rotationProperties = vertical
          ? { rotateX: -rotation }
          : { rotateY: rotation };

        timeline.to(
          panel,
          {
            flexGrow: isActive ? grow : weights[index],
            ...rotationProperties,
            duration: durationValue,
            ease,
          },
          0,
        );

        if (mediaElement) {
          const drift = clamp(active - index, -1.5, 1.5);
          const shift = drift * parallax * mediaSize * 0.06;
          timeline.to(
            mediaElement,
            {
              xPercent: -50,
              yPercent: -50,
              x: vertical ? 0 : isActive ? 0 : shift,
              y: vertical ? (isActive ? 0 : shift) : 0,
              '--ag-gray': grayscale ? (isActive ? 0 : 1) : 0,
              '--ag-dim': isActive ? 0 : 0.34,
              duration: durationValue,
              ease,
            },
            0,
          );
        }

        if (showLabels && bar && text) {
          if (isActive) {
            timeline.to(
              [bar, text],
              {
                opacity: 1,
                x: 0,
                duration: durationValue,
                ease,
                stagger: reducedMotion ? 0 : stagger,
              },
              0,
            );
          } else {
            timeline.to(
              [bar, text],
              {
                opacity: 0,
                x: -14,
                duration: durationValue * 0.6,
                ease,
              },
              0,
            );
          }
        }
      });

      timelineRef.current = timeline;
    },
    [active, count, duration, ease, grayscale, panelWeights, parallax, reducedMotion, resolvedRatio, showLabels, stagger, tilt, vertical],
  );

  const applyLayoutRef = useRef(applyLayout);
  const layoutConfigRef = useRef({ resolvedGap, resolvedRatio });
  applyLayoutRef.current = applyLayout;
  layoutConfigRef.current = { resolvedGap, resolvedRatio };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const measure = () => {
      const config = layoutConfigRef.current;
      const rect = root.getBoundingClientRect();
      const total = vertical ? rect.height : rect.width;
      const usable = Math.max(total - config.resolvedGap * Math.max(0, count - 1), 120);
      const size = Math.max(140, usable * clamp(config.resolvedRatio, 0.2, 0.96) * 1.22);
      mediaSizeRef.current = size;
      root.style.setProperty('--ag-media-size', `${size}px`);
      applyLayoutRef.current(false);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [count, vertical]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const rect = root.getBoundingClientRect();
    const total = vertical ? rect.height : rect.width;
    const usable = Math.max(total - resolvedGap * Math.max(0, count - 1), 120);
    const size = Math.max(140, usable * clamp(resolvedRatio, 0.2, 0.96) * 1.22);
    mediaSizeRef.current = size;
    root.style.setProperty('--ag-media-size', `${size}px`);
  }, [count, resolvedGap, resolvedRatio, vertical]);

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(
    () => () => {
      timelineRef.current?.kill();
    },
    [],
  );

  const activate = index => {
    if (interactive) setActive(index);
  };

  const handleEnter = index => {
    if (interactive && lockedIndex < 0 && trigger === 'hover') activate(index);
  };

  const handleLeave = () => {
    if (interactive && lockedIndex < 0 && trigger === 'hover') activate(resolvedRestIndex);
  };

  const handleClick = index => {
    if (!interactive || lockedIndex >= 0) return;
    const wasActive = activeAtPointerDownRef.current ?? index === active;
    activeAtPointerDownRef.current = null;
    if (!wasActive) {
      activate(index);
      return;
    }
    activate(index);
    const panel = panelRefs.current[index];
    const frame = panel?.querySelector('.ag-panel__frame');
    const overlay = panel?.querySelector('.ag-panel__overlay');
    const image = mediaRefs.current[index]?.querySelector('img');
    const frameRect = frame?.getBoundingClientRect();
    const imageRect = image?.getBoundingClientRect();
    const imageStyle = image ? window.getComputedStyle(image) : null;
    const overlayStyle = overlay ? window.getComputedStyle(overlay) : null;
    onSelect?.(items[index], index, {
      frame,
      image,
      overlay,
      trigger: triggerRefs.current[index],
      frameRect: frameRect
        ? { top: frameRect.top, left: frameRect.left, width: frameRect.width, height: frameRect.height }
        : null,
      imageRect: imageRect
        ? { top: imageRect.top, left: imageRect.left, width: imageRect.width, height: imageRect.height }
        : null,
      objectPosition: imageStyle?.objectPosition,
      overlayBackground: overlayStyle?.backgroundImage,
      overlayOpacity: overlayStyle ? Number.parseFloat(overlayStyle.opacity) || 1 : 1,
      currentSrc: image?.currentSrc || items[index].image,
    });
  };

  const handleKeyDown = (index, event) => {
    if (!interactive) return;
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const backward = event.key === 'ArrowLeft' || event.key === 'ArrowUp';
    if (!forward && !backward) return;

    event.preventDefault();
    const next = forward ? (index + 1) % count : (index - 1 + count) % count;
    activate(next);
    triggerRefs.current[next]?.focus();
  };

  const resolvedHeight = typeof height === 'number' ? `${height}px` : height;

  return (
    <ul
      ref={rootRef}
      className={`accordion-gallery${vertical ? ' accordion-gallery--vertical' : ''}${className ? ` ${className}` : ''}`}
      style={{
        '--ag-accent': accentColor,
        '--ag-overlay': overlayColor,
        '--ag-text': textColor,
        '--ag-gap': `${resolvedGap}px`,
        '--ag-radius': `${radius}px`,
        height: resolvedHeight,
      }}
      aria-label="Estudos visuais"
      onMouseLeave={handleLeave}
    >
      {items.map((item, index) => {
        const isActive = index === active;
        return (
          <li
            key={item.id ?? item.image}
            ref={element => { panelRefs.current[index] = element; }}
            className={`ag-panel${isActive ? ' ag-panel--active' : ''}`}
            style={{ borderRadius: `${radius}px` }}
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={handleLeave}
            data-gallery-item={item.id}
          >
            <button
              ref={element => { triggerRefs.current[index] = element; }}
              className="ag-panel__trigger"
              type="button"
              disabled={!interactive}
              onPointerDown={() => { activeAtPointerDownRef.current = index === active; }}
              onClick={() => handleClick(index)}
              onFocus={() => activate(index)}
              onKeyDown={event => handleKeyDown(index, event)}
              aria-haspopup="dialog"
              aria-controls="study-dialog"
              aria-expanded={lockedId === item.id ? 'true' : undefined}
              aria-current={isActive ? 'true' : undefined}
            >
              <span className="ag-panel__frame" aria-hidden="true">
                <span
                  className="ag-panel__media"
                  ref={element => { mediaRefs.current[index] = element; }}
                >
                  <img
                    src={item.image}
                    srcSet={item.srcSet}
                    sizes={item.sizes ?? '(max-width: 520px) 78vw, 48vw'}
                    alt={item.alt ?? ''}
                    width={item.width ?? 900}
                    height={item.height ?? 1200}
                    loading={item.loading ?? 'lazy'}
                    decoding="async"
                    draggable="false"
                  />
                </span>
                <span className="ag-panel__overlay" aria-hidden="true" />
              </span>
              {showLabels ? (
                <span className="ag-panel__label">
                  <span className="ag-panel__bar" ref={element => { barRefs.current[index] = element; }} />
                  <span className="ag-panel__copy">
                    <span className="ag-panel__text" ref={element => { textRefs.current[index] = element; }}>
                      {item.label}
                    </span>
                    {item.meta ? <span className="ag-panel__meta">{item.meta}</span> : null}
                  </span>
                </span>
              ) : null}
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default AccordionGallery;
