import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react';

// Adapted for timed and controlled progress from React Bits' ScrollExpand.
// Source and upstream terms are recorded in THIRD_PARTY_NOTICES.md.

const clamp = (value, min, max) => (value < min ? min : value > max ? max : value);

const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

const ScrollExpand = forwardRef(({
  src = '',
  srcSet,
  sizes,
  mediaType = 'image',
  poster = '',
  alt = '',
  title = '',
  scrollHint = '',
  startWidth = 42,
  startHeight = 58,
  compactStartWidth,
  compactStartHeight,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  autoPlay = false,
  autoPlayDelay = 1000,
  autoPlayDuration = 1600,
  progress,
  onComplete,
  children,
  className = '',
  style,
  ...rest
}, forwardedRef) => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const mediaRef = useRef(null);
  const titleRef = useRef(null);
  const overlayRef = useRef(null);
  const scrimRef = useRef(null);
  const hintRef = useRef(null);
  const completeRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const imperativeProgressRef = useRef(typeof progress === 'number' ? clamp(progress, 0, 1) : null);
  const [mediaFailed, setMediaFailed] = useState(false);

  const propsRef = useRef({});
  propsRef.current = {
    startWidth,
    startHeight,
    compactStartWidth,
    compactStartHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
  };
  onCompleteRef.current = onComplete;

  const applyProgress = useCallback(value => {
    const frame = frameRef.current;
    const mediaElement = mediaRef.current;
    if (!frame || !mediaElement) return;

    const config = propsRef.current;
    const bounded = clamp(value, 0, 1);
    const eased = smoothstep(0, 1, bounded);
    const compact = (rootRef.current?.clientWidth ?? window.innerWidth) <= 720;
    const initialWidth = compact && config.compactStartWidth != null
      ? config.compactStartWidth
      : config.startWidth;
    const initialHeight = compact && config.compactStartHeight != null
      ? config.compactStartHeight
      : config.startHeight;

    const width = initialWidth + (100 - initialWidth) * eased;
    const height = initialHeight + (100 - initialHeight) * eased;
    const insetX = Math.max(0, (100 - width) / 2);
    const insetY = Math.max(0, (100 - height) / 2);
    const radius = config.startRadius + (config.endRadius - config.startRadius) * eased;
    frame.style.clipPath = `inset(${insetY}% ${insetX}% ${insetY}% ${insetX}% round ${radius}px)`;

    mediaElement.style.transform = `scale(${config.mediaZoom + (1 - config.mediaZoom) * eased})`;

    if (scrimRef.current) {
      scrimRef.current.style.opacity = `${config.overlayScrim * eased}`;
    }

    if (titleRef.current) {
      const out = smoothstep(0.36, 0.82, bounded);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-24 * out}px, 0) scale(${1 + 0.04 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, bounded);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const incoming = smoothstep(0.7, 1, bounded);
      overlayRef.current.style.opacity = `${incoming}`;
      overlayRef.current.style.transform = `translate3d(0, ${20 * (1 - incoming)}px, 0)`;
    }
  }, []);

  useImperativeHandle(
    forwardedRef,
    () => ({
      setProgress(value) {
        const next = clamp(value, 0, 1);
        imperativeProgressRef.current = next;
        applyProgress(next);
      },
      getFrameRect() {
        return frameRef.current?.getBoundingClientRect() ?? null;
      },
    }),
    [applyProgress],
  );

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrame = 0;
    let delayTimer = 0;
    let current = 0;
    let target = 0;
    let stageHeight = 0;
    let running = false;
    let startTime = 0;

    let removeInteractionListeners = () => {};

    const notifyComplete = reason => {
      if (completeRef.current) return;
      completeRef.current = true;
      onCompleteRef.current?.({ reason });
    };

    const measure = () => {
      const config = propsRef.current;
      stageHeight = config.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageHeight <= 0) stageHeight = window.innerHeight;
      stage.style.height = `${stageHeight}px`;
      track.style.height = autoPlay || typeof progress === 'number'
        ? `${stageHeight}px`
        : `${stageHeight * (1 + Math.max(0, config.scrollDistance) + Math.max(0, config.holdDistance))}px`;

      const width = root.clientWidth || window.innerWidth;
      stage.style.setProperty('--se-title-size', `${clamp(width * 0.082, 32, 112)}px`);
    };

    const onResize = () => {
      measure();
      applyProgress(imperativeProgressRef.current ?? current);
    };

    measure();
    const resizeObserver = 'ResizeObserver' in window ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(root);
    window.addEventListener('resize', onResize);

    if (!enabled) {
      current = 1;
      applyProgress(1);
      notifyComplete('disabled');
    } else if (typeof progress === 'number') {
      current = clamp(progress, 0, 1);
      imperativeProgressRef.current = current;
      applyProgress(current);
    } else if (autoPlay) {
      current = reduceMotion ? 1 : 0;
      applyProgress(current);

      if (reduceMotion) {
        notifyComplete('reduced-motion');
      } else {
        const finish = reason => {
          removeInteractionListeners();
          if (animationFrame) cancelAnimationFrame(animationFrame);
          if (delayTimer) window.clearTimeout(delayTimer);
          current = 1;
          applyProgress(1);
          notifyComplete(reason);
        };

        const finishOnInteraction = () => finish('interaction');

        const finishWhenHidden = () => {
          if (document.hidden) finish('visibility');
        };

        const finishOnNavigationKey = event => {
          if (['ArrowDown', 'End', 'Enter', 'PageDown', ' '].includes(event.key)) {
            finishOnInteraction();
          }
        };

        removeInteractionListeners = () => {
          window.removeEventListener('wheel', finishOnInteraction);
          window.removeEventListener('touchstart', finishOnInteraction);
          window.removeEventListener('pointerdown', finishOnInteraction);
          window.removeEventListener('keydown', finishOnNavigationKey);
          document.removeEventListener('visibilitychange', finishWhenHidden);
        };

        window.addEventListener('wheel', finishOnInteraction, { passive: true });
        window.addEventListener('touchstart', finishOnInteraction, { passive: true });
        window.addEventListener('pointerdown', finishOnInteraction, { passive: true });
        window.addEventListener('keydown', finishOnNavigationKey);
        document.addEventListener('visibilitychange', finishWhenHidden);

        const tickAutoPlay = timestamp => {
          if (!startTime) startTime = timestamp;
          const elapsed = timestamp - startTime;
          current = clamp(elapsed / Math.max(1, autoPlayDuration), 0, 1);
          applyProgress(current);

          if (current < 1) {
            animationFrame = requestAnimationFrame(tickAutoPlay);
          } else {
            removeInteractionListeners();
            notifyComplete('auto-play');
          }
        };

        delayTimer = window.setTimeout(() => {
          animationFrame = requestAnimationFrame(tickAutoPlay);
        }, Math.max(0, autoPlayDelay));
      }
    } else {
      const readProgress = () => {
        const config = propsRef.current;
        const span = stageHeight * Math.max(0.01, config.scrollDistance);
        if (config.useWindowScroll) {
          const top = track.getBoundingClientRect().top;
          return clamp(-top / span, 0, 1);
        }
        return clamp(root.scrollTop / span, 0, 1);
      };

      const tickScroll = () => {
        const config = propsRef.current;
        const follow = config.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * config.smoothing));
        current += (target - current) * follow;
        if (Math.abs(target - current) < 0.0004) {
          current = target;
          running = false;
        }
        applyProgress(current);
        animationFrame = running ? requestAnimationFrame(tickScroll) : 0;
      };

      const onScroll = () => {
        target = readProgress();
        if (propsRef.current.smoothing <= 0 || reduceMotion) {
          current = target;
          applyProgress(current);
          return;
        }
        if (!running) {
          running = true;
          animationFrame = requestAnimationFrame(tickScroll);
        }
      };

      current = readProgress();
      target = current;
      applyProgress(current);
      const scroller = useWindowScroll ? window : root;
      scroller.addEventListener('scroll', onScroll, { passive: true });

      return () => {
        if (animationFrame) cancelAnimationFrame(animationFrame);
        if (delayTimer) window.clearTimeout(delayTimer);
        scroller.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onResize);
        resizeObserver?.disconnect();
      };
    }

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      if (delayTimer) window.clearTimeout(delayTimer);
      removeInteractionListeners();
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
  }, [applyProgress, autoPlay, autoPlayDelay, autoPlayDuration, enabled, progress, useWindowScroll]);

  const mediaElement = mediaType === 'video' ? (
    <video
      ref={mediaRef}
      className="scroll-expand__media"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      onError={() => setMediaFailed(true)}
    />
  ) : (
    <img
      ref={mediaRef}
      className="scroll-expand__media"
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width="1600"
      height="1066"
      alt={alt}
      draggable={false}
      fetchPriority="high"
      decoding="async"
      onError={() => setMediaFailed(true)}
    />
  );

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${!autoPlay && typeof progress !== 'number' && !useWindowScroll ? 'scroll-expand--scroller' : ''} ${mediaFailed ? 'scroll-expand--media-failed' : ''} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          <div ref={frameRef} className="scroll-expand__frame">
            {mediaElement}
            <div className="scroll-expand__fallback" aria-hidden="true" />
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            ) : null}
          </div>
          {title ? (
            <div ref={titleRef} className="scroll-expand__title" aria-hidden="true">
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint" aria-hidden="true">
              {scrollHint}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
});

ScrollExpand.displayName = 'ScrollExpand';

export default ScrollExpand;
