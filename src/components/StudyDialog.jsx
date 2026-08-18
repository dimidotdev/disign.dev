import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

import './StudyDialog.css';

const rectValues = rect => ({
  left: rect.left,
  top: rect.top,
  width: rect.width,
  height: rect.height,
});

const relativeRect = (inner, outer) => ({
  left: inner.left - outer.left,
  top: inner.top - outer.top,
  width: inner.width,
  height: inner.height,
});

const getTransitionTransforms = (source, target) => {
  const frameScaleX = source.frame.width / Math.max(1, target.frame.width);
  const frameScaleY = source.frame.height / Math.max(1, target.frame.height);
  const sourceImageWidth = source.image.width / Math.max(frameScaleX, 0.001);
  const sourceImageHeight = source.image.height / Math.max(frameScaleY, 0.001);

  return {
    frame: {
      x: source.frame.left - target.frame.left,
      y: source.frame.top - target.frame.top,
      scaleX: frameScaleX,
      scaleY: frameScaleY,
    },
    image: {
      x: source.image.left / Math.max(frameScaleX, 0.001) - target.image.left,
      y: source.image.top / Math.max(frameScaleY, 0.001) - target.image.top,
      scaleX: sourceImageWidth / Math.max(1, target.image.width),
      scaleY: sourceImageHeight / Math.max(1, target.image.height),
    },
  };
};

export default function StudyDialog({ selection, onClose }) {
  const dialogRef = useRef(null);
  const panelRef = useRef(null);
  const coverRef = useRef(null);
  const coverImageRef = useRef(null);
  const transitionRef = useRef(null);
  const transitionImageRef = useRef(null);
  const transitionShadeRef = useRef(null);
  const closeButtonRef = useRef(null);
  const timelineRef = useRef(null);
  const animationFrameRef = useRef(0);
  const stageRef = useRef('closed');
  const [stage, setStage] = useState('closed');

  const item = selection?.item;

  const changeStage = useCallback(next => {
    stageRef.current = next;
    setStage(next);
  }, []);

  const getLiveSourceGeometry = useCallback(() => {
    if (!item) return null;
    const panel = document.querySelector(`[data-gallery-item="${item.id}"]`);
    const frame = selection?.origin?.frame?.isConnected
      ? selection.origin.frame
      : panel?.querySelector('.ag-panel__frame');
    const image = selection?.origin?.image?.isConnected
      ? selection.origin.image
      : panel?.querySelector('.ag-panel__media img');
    const overlay = selection?.origin?.overlay?.isConnected
      ? selection.origin.overlay
      : panel?.querySelector('.ag-panel__overlay');
    const frameRect = frame?.getBoundingClientRect() ?? selection?.origin?.frameRect;
    const imageRect = image?.getBoundingClientRect() ?? selection?.origin?.imageRect;
    if (!frameRect || !imageRect || frameRect.width <= 0 || frameRect.height <= 0) return null;

    const frameStyle = frame ? window.getComputedStyle(frame) : null;
    const imageStyle = image ? window.getComputedStyle(image) : null;
    const overlayStyle = overlay ? window.getComputedStyle(overlay) : null;

    return {
      frame: rectValues(frameRect),
      image: relativeRect(imageRect, frameRect),
      radius: frameStyle?.borderRadius || '0px',
      objectPosition:
        imageStyle?.objectPosition ||
        selection?.origin?.objectPosition ||
        item.coverPosition ||
        '50% 50%',
      overlayBackground:
        overlayStyle?.backgroundImage ||
        selection?.origin?.overlayBackground ||
        'linear-gradient(180deg, transparent 42%, rgb(0 0 0 / 72%) 100%)',
      overlayOpacity: overlayStyle
        ? Number.parseFloat(overlayStyle.opacity) || 1
        : selection?.origin?.overlayOpacity ?? 1,
    };
  }, [item, selection]);

  const getCoverGeometry = useCallback(() => {
    const cover = coverRef.current;
    const image = coverImageRef.current;
    if (!cover || !image) return null;
    const frameRect = cover.getBoundingClientRect();
    const imageRect = image.getBoundingClientRect();
    if (frameRect.width <= 0 || frameRect.height <= 0) return null;
    return {
      frame: rectValues(frameRect),
      image: relativeRect(imageRect, frameRect),
      radius: window.getComputedStyle(cover).borderRadius,
      objectPosition: window.getComputedStyle(image).objectPosition,
    };
  }, []);

  const restoreSourceFocus = useCallback(() => {
    if (!item) return;
    const trigger = selection?.origin?.trigger?.isConnected
      ? selection.origin.trigger
      : document.querySelector(`[data-gallery-item="${item.id}"] .ag-panel__trigger`);
    trigger?.focus({ preventScroll: true });
  }, [item, selection]);

  const finishClose = useCallback(() => {
    if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = 0;
    timelineRef.current?.kill();
    timelineRef.current = null;
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    gsap.set(transitionRef.current, { display: 'none' });
    gsap.set(panelRef.current, { opacity: 0 });
    gsap.set(coverRef.current, { opacity: 1 });
    changeStage('closed');
    restoreSourceFocus();
    onClose?.();
  }, [changeStage, onClose, restoreSourceFocus]);

  const finishOpen = useCallback(() => {
    const revealCover = () => {
      if (stageRef.current !== 'opening') return;
      timelineRef.current = null;
      gsap.set(coverRef.current, { opacity: 1 });
      gsap.set(transitionRef.current, { display: 'none' });
      gsap.set(panelRef.current, { opacity: 1 });
      changeStage('open');
      closeButtonRef.current?.focus({ preventScroll: true });
    };

    const image = coverImageRef.current;
    if (!image?.decode) {
      revealCover();
      return;
    }
    image.decode().catch(() => {}).then(revealCover);
  }, [changeStage]);

  const openDirectly = useCallback(() => {
    if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
    animationFrameRef.current = 0;
    timelineRef.current?.kill();
    timelineRef.current = null;
    gsap.set(transitionRef.current, { display: 'none' });
    gsap.set(coverRef.current, { opacity: 1 });
    gsap.set(panelRef.current, { opacity: 1 });
    changeStage('open');
    closeButtonRef.current?.focus({ preventScroll: true });
  }, [changeStage]);

  const animateOpen = useCallback(() => {
    const source = getLiveSourceGeometry();
    const cover = getCoverGeometry();
    const transition = transitionRef.current;
    const transitionImage = transitionImageRef.current;
    const shade = transitionShadeRef.current;
    const panel = panelRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!source || !cover || !transition || !transitionImage || !shade || !panel || reduced) {
      openDirectly();
      return;
    }

    timelineRef.current?.kill();
    changeStage('opening');
    const from = getTransitionTransforms(source, cover);
    gsap.set(panel, { opacity: 0 });
    gsap.set(coverRef.current, { opacity: 0 });
    gsap.set(transition, {
      display: 'block',
      ...cover.frame,
      ...from.frame,
      borderRadius: source.radius,
      opacity: 1,
      transformOrigin: 'top left',
    });
    gsap.set(transitionImage, {
      ...cover.image,
      ...from.image,
      objectPosition: source.objectPosition,
      transformOrigin: 'top left',
    });
    gsap.set(shade, {
      backgroundImage: source.overlayBackground,
      opacity: source.overlayOpacity,
    });

    const timeline = gsap.timeline({
      paused: true,
      onComplete: finishOpen,
    });
    timeline.to(
      transition,
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        borderRadius: cover.radius,
        duration: 0.82,
        ease: 'power3.out',
      },
      0,
    );
    timeline.to(
      transitionImage,
      {
        x: 0,
        y: 0,
        scaleX: 1,
        scaleY: 1,
        objectPosition: cover.objectPosition,
        duration: 0.82,
        ease: 'power3.out',
      },
      0,
    );
    timeline.to(shade, { opacity: 0, duration: 0.46, ease: 'power2.out' }, 0.08);
    timeline.to(panel, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 0.5);
    timelineRef.current = timeline;
    animationFrameRef.current = window.requestAnimationFrame(() => {
      animationFrameRef.current = 0;
      if (stageRef.current === 'opening') timeline.play(0);
    });
  }, [changeStage, finishOpen, getCoverGeometry, getLiveSourceGeometry, openDirectly]);

  const requestClose = useCallback(() => {
    if (!item || stageRef.current === 'closing' || stageRef.current === 'closed') return;

    if (stageRef.current === 'opening' && timelineRef.current) {
      changeStage('closing');
      if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = 0;
      if (timelineRef.current.progress() <= 0.001) {
        finishClose();
        return;
      }
      timelineRef.current.eventCallback('onComplete', null);
      timelineRef.current.eventCallback('onReverseComplete', finishClose);
      timelineRef.current.reverse();
      return;
    }

    const source = getLiveSourceGeometry();
    const cover = getCoverGeometry();
    const transition = transitionRef.current;
    const transitionImage = transitionImageRef.current;
    const shade = transitionShadeRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!source || !cover || !transition || !transitionImage || !shade || reduced) {
      finishClose();
      return;
    }

    timelineRef.current?.kill();
    changeStage('closing');
    const to = getTransitionTransforms(source, cover);
    gsap.set(transition, {
      display: 'block',
      ...cover.frame,
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      borderRadius: cover.radius,
      opacity: 1,
      transformOrigin: 'top left',
    });
    gsap.set(transitionImage, {
      ...cover.image,
      x: 0,
      y: 0,
      scaleX: 1,
      scaleY: 1,
      objectPosition: cover.objectPosition,
      transformOrigin: 'top left',
    });
    gsap.set(shade, {
      backgroundImage: source.overlayBackground,
      opacity: 0,
    });
    gsap.set(coverRef.current, { opacity: 0 });
    gsap.set(panelRef.current, { opacity: 1 });

    const timeline = gsap.timeline({ paused: true, onComplete: finishClose });
    timeline.to(
      transition,
      {
        ...to.frame,
        borderRadius: source.radius,
        duration: 0.8,
        ease: 'power3.out',
      },
      0,
    );
    timeline.to(
      transitionImage,
      {
        ...to.image,
        objectPosition: source.objectPosition,
        duration: 0.8,
        ease: 'power3.out',
      },
      0,
    );
    timeline.to(panelRef.current, { opacity: 0, duration: 0.32, ease: 'power2.in' }, 0.08);
    timeline.to(shade, { opacity: source.overlayOpacity, duration: 0.4, ease: 'power2.in' }, 0.3);
    timelineRef.current = timeline;
    animationFrameRef.current = window.requestAnimationFrame(() => {
      animationFrameRef.current = 0;
      if (stageRef.current === 'closing') timeline.play(0);
    });
  }, [changeStage, finishClose, getCoverGeometry, getLiveSourceGeometry, item, openDirectly]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!item || !dialog || dialog.open) return undefined;

    let cancelled = false;
    const begin = () => {
      if (cancelled || dialog.open) return;
      dialog.showModal();
      changeStage('opening');
      animateOpen();
    };

    const transitionImage = transitionImageRef.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && transitionImage?.decode) {
      transitionImage.decode().catch(() => {}).then(begin);
    } else {
      begin();
    }

    return () => {
      cancelled = true;
      if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = 0;
    };
  }, [animateOpen, changeStage, item]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const handleCancel = event => {
      event.preventDefault();
      requestClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [requestClose]);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const settleInterruptedMotion = event => {
      if (!event.matches) return;
      if (stageRef.current === 'opening') openDirectly();
      if (stageRef.current === 'closing') finishClose();
    };
    const settleWhenHidden = () => {
      if (!document.hidden) return;
      if (stageRef.current === 'opening') openDirectly();
      if (stageRef.current === 'closing') finishClose();
    };
    const settleOnResize = () => {
      if (stageRef.current === 'opening') openDirectly();
      if (stageRef.current === 'closing') finishClose();
    };
    motion.addEventListener?.('change', settleInterruptedMotion);
    document.addEventListener('visibilitychange', settleWhenHidden);
    window.addEventListener('resize', settleOnResize);
    return () => {
      motion.removeEventListener?.('change', settleInterruptedMotion);
      document.removeEventListener('visibilitychange', settleWhenHidden);
      window.removeEventListener('resize', settleOnResize);
    };
  }, [finishClose, openDirectly]);

  useEffect(() => () => {
    if (animationFrameRef.current) window.cancelAnimationFrame(animationFrameRef.current);
    timelineRef.current?.kill();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id="study-dialog"
      className="study-dialog"
      data-state={stage}
      aria-labelledby="study-dialog-title"
      aria-describedby="study-dialog-body"
      aria-busy={stage === 'opening' || stage === 'closing'}
      onPointerDown={event => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <article ref={panelRef} className="study-dialog__panel">
        <figure ref={coverRef} className="study-dialog__cover">
          <img
            ref={coverImageRef}
            src={item?.image}
            srcSet={item?.srcSet}
            sizes="(max-width: 720px) calc(100vw - 1rem), min(68rem, calc(100vw - 2rem))"
            alt={item?.alt ?? ''}
            style={{ objectPosition: item?.coverPosition }}
            width={item?.width}
            height={item?.height}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <button
          ref={closeButtonRef}
          className="study-dialog__close"
          type="button"
          aria-label="Fechar capítulo"
          onClick={requestClose}
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="study-dialog__content">
          <p className="study-dialog__eyebrow">{item?.meta ?? 'Estudo'}</p>
          <h2 id="study-dialog-title">{item?.label ?? 'Capítulo'}</h2>
          <p className="study-dialog__subtitle">{item?.subtitle}</p>
          <p id="study-dialog-body" className="study-dialog__body">{item?.body}</p>
        </div>
      </article>

      <div ref={transitionRef} className="study-dialog__transition" aria-hidden="true">
        <img
          ref={transitionImageRef}
          src={selection?.origin?.currentSrc || item?.image}
          alt=""
          draggable="false"
          decoding="sync"
        />
        <span ref={transitionShadeRef} />
      </div>
    </dialog>
  );
}
