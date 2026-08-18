import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import PortfolioScene from './components/PortfolioScene.jsx';
import ReturnTransition from './components/ReturnTransition.jsx';
import ScrollExpand from './components/ScrollExpand.jsx';
import StudyDialog from './components/StudyDialog.jsx';
import MaskedHeading from './components/MaskedHeading.jsx';
import { portfolioItems } from './data/portfolio.js';

const media = {
  src: '/media/olhar-1600.webp',
  srcSet: '/media/olhar-960.webp 960w, /media/olhar-1600.webp 1600w, /media/olhar-2400.webp 2400w',
  sizes: '100vw',
};

const manifestoMedia = {
  src: '/media/paisagem-manifesto-960.webp',
  srcSet: '/media/paisagem-manifesto-960.webp 960w, /media/paisagem-manifesto-1600.webp 1600w, /media/paisagem-manifesto-2400.webp 2400w',
  sizes: '100vw',
};

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(() =>
    typeof window === 'undefined'
      ? false
      : window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    if (query.addEventListener) {
      query.addEventListener('change', update);
      return () => query.removeEventListener('change', update);
    }
    query.addListener(update);
    return () => query.removeListener(update);
  }, []);

  return reduced;
};

export default function App() {
  const reducedMotion = useReducedMotion();
  const completedByInteraction = useRef(false);
  const preview = useMemo(() => {
    if (!import.meta.env.DEV) return '';
    return new URLSearchParams(window.location.search).get('scene') ?? '';
  }, []);

  const forcedProgress = preview === 'opening' ? 0 : preview === 'expanded' ? 1 : undefined;
  const forceMediaFailure = preview === 'failure';
  const forceManifestoResolution = preview === 'manifesto-resolved';
  const [phase, setPhase] = useState(() => {
    if (preview === 'portfolio' || preview === 'modal') return 'portfolio';
    if (reducedMotion || preview === 'manifesto' || forceManifestoResolution) return 'complete';
    if (preview === 'expanded') return 'expanded';
    return 'opening';
  });
  const [selectedStudy, setSelectedStudy] = useState(() =>
    preview === 'modal' ? { item: portfolioItems[2], index: 2, origin: null } : null,
  );

  useEffect(() => {
    if (!reducedMotion) return;
    setPhase(current => {
      if (current === 'returning' || current === 'contracting') return 'portfolio';
      if (current === 'opening' || current === 'expanded' || current === 'transitioning') return 'complete';
      return current;
    });
  }, [reducedMotion]);

  useEffect(() => {
    if (phase !== 'expanded' || preview) return undefined;
    const hold = completedByInteraction.current ? 80 : 680;
    const timer = window.setTimeout(() => setPhase('transitioning'), hold);
    return () => window.clearTimeout(timer);
  }, [phase, preview]);

  useEffect(() => {
    if (phase !== 'transitioning') return undefined;
    const timer = window.setTimeout(() => setPhase('complete'), 980);
    return () => window.clearTimeout(timer);
  }, [phase]);

  const handleExpansionComplete = useCallback(({ reason } = {}) => {
    completedByInteraction.current = reason === 'interaction' || reason === 'visibility';
    setPhase(current => (current === 'opening' ? 'expanded' : current));
  }, []);

  const handleExplore = useCallback(() => {
    setPhase(current => {
      if (current !== 'complete') return current;
      return reducedMotion ? 'portfolio' : 'returning';
    });
  }, [reducedMotion]);

  const handleReturnCovered = useCallback(() => {
    setPhase(current => (current === 'returning' ? 'contracting' : current));
  }, []);

  const handleReturnComplete = useCallback(() => {
    setPhase(current => (current === 'contracting' ? 'portfolio' : current));
  }, []);

  const handleStudySelect = useCallback((item, index, origin) => {
    setSelectedStudy({ item, index, origin });
  }, []);

  const handleStudyClose = useCallback(() => setSelectedStudy(null), []);

  const showOpening = ['opening', 'expanded', 'transitioning'].includes(phase);
  const showManifesto = phase !== 'contracting' && phase !== 'portfolio';
  const showPortfolio = phase === 'contracting' || phase === 'portfolio';
  const showReturn = phase === 'returning' || phase === 'contracting';

  return (
    <main className="experience" data-phase={phase}>
      <h1 className="sr-only">disign.dev — design útil, por princípio</h1>

      {showOpening ? (
        <section
          className={`opening-layer opening-layer--${phase}`}
          aria-label="Apresentação"
        >
          <ScrollExpand
            src={forceMediaFailure ? '/media/inexistente.webp' : media.src}
            srcSet={forceMediaFailure ? undefined : media.srcSet}
            sizes={media.sizes}
            alt="Câmera Leica sobre uma mesa de trabalho, ao lado de um notebook."
            title="disign.dev"
            startWidth={48}
            startHeight={58}
            compactStartWidth={78}
            compactStartHeight={54}
            startRadius={0}
            endRadius={0}
            mediaZoom={1.16}
            overlayScrim={0.48}
            autoPlay={forcedProgress === undefined}
            autoPlayDelay={1000}
            autoPlayDuration={1680}
            progress={forcedProgress}
            onComplete={handleExpansionComplete}
          >
            <div className="opening-message">
              <p className="opening-message__statement">Primeiro,<br />o olhar.</p>
            </div>
          </ScrollExpand>
        </section>
      ) : null}

      {showManifesto ? (
        <ManifestoScene
          active={phase === 'complete' || phase === 'returning'}
          busy={phase === 'returning'}
          forceResolved={forceManifestoResolution}
          onExplore={handleExplore}
          showReducedImage={reducedMotion}
        />
      ) : null}

      {showPortfolio ? (
        <PortfolioScene
          interactive={phase === 'portfolio'}
          lockedId={selectedStudy?.item.id}
          onSelect={handleStudySelect}
        />
      ) : null}

      {showReturn ? (
        <ReturnTransition
          phase={phase}
          media={media}
          onCovered={handleReturnCovered}
          onComplete={handleReturnComplete}
        />
      ) : null}

      <StudyDialog selection={selectedStudy} onClose={handleStudyClose} />
    </main>
  );
}

function ManifestoScene({ active, busy, forceResolved, onExplore, showReducedImage }) {
  const sceneRef = useRef(null);
  const [resolved, setResolved] = useState(forceResolved || showReducedImage);

  useEffect(() => {
    if (forceResolved || showReducedImage) {
      setResolved(true);
      return undefined;
    }

    if (!active) {
      setResolved(false);
      return undefined;
    }

    const timer = window.setTimeout(() => setResolved(true), 1700);
    return () => window.clearTimeout(timer);
  }, [active, forceResolved, showReducedImage]);

  return (
    <section
      ref={sceneRef}
      className={`manifesto-scene${resolved ? ' manifesto-scene--resolved' : ''}`}
      aria-labelledby="manifesto-title"
      data-manifesto-state={resolved ? 'resolved' : 'focused'}
      data-action-state={resolved ? 'visible' : 'held'}
      aria-busy={busy}
    >
      <header className="manifesto-scene__masthead">
        <a className="wordmark" href="https://disign.dev" aria-label="disign.dev — reiniciar apresentação">
          <img className="wordmark__mark" src="/icon.svg" width="16" height="16" alt="" />
          disign.dev
        </a>
      </header>

      {showReducedImage ? (
        <figure className="manifesto-scene__still">
          <img
            {...media}
            width="1600"
            height="1066"
            alt="Câmera Leica sobre uma mesa de trabalho, ao lado de um notebook."
          />
          <figcaption>Primeiro, o olhar.</figcaption>
        </figure>
      ) : null}

      <div className="manifesto-scene__composition">
        <p className="manifesto-scene__eyebrow">Design útil, por princípio</p>
        <h2 id="manifesto-title">
          <MaskedHeading
            text="A ferramenta amplia."
            src={manifestoMedia.src}
            srcSet={manifestoMedia.srcSet}
            sizes={manifestoMedia.sizes}
            brightness={1.18}
            drift={30}
            fillScale={1.1}
            grayscale
            objectPosition="50% 59%"
            projectionRef={sceneRef}
            enabled={active}
            className="manifesto-scene__masked"
          />
          <span className="manifesto-scene__decision">O olhar decide.</span>
        </h2>
        <p className="manifesto-scene__body">
          Design começa antes da interface: naquilo que escolhemos ver, preservar e transformar.
        </p>
        <div
          className="manifesto-scene__action-group"
          aria-hidden={!resolved}
        >
          <button
            className="manifesto-scene__action"
            type="button"
            disabled={!resolved || busy}
            onClick={onExplore}
          >
            Explorar
          </button>
          <p className="manifesto-scene__caption">Um manifesto sobre design útil</p>
        </div>
      </div>
    </section>
  );
}
