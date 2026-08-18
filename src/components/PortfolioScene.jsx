import { useEffect, useRef } from 'react';

import AccordionGallery from './AccordionGallery.jsx';
import { portfolioItems } from '../data/portfolio.js';

import './PortfolioScene.css';

const galleryProps = {
  defaultIndex: 2,
  expandRatio: 0.6,
  compactExpandRatio: 0.93,
  gap: 12,
  compactGap: 6,
  radius: 0,
  height: '58svh',
  duration: 0.92,
  ease: 'power4.inOut',
  parallax: 0.68,
  tilt: 4.5,
  stagger: 0.08,
  trigger: 'hover',
};

export default function PortfolioScene({ interactive, lockedId, onSelect }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!interactive) return undefined;
    const frame = window.requestAnimationFrame(() => {
      rootRef.current
        ?.querySelector('[data-gallery-item="olhar"] .ag-panel__trigger')
        ?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [interactive]);

  return (
    <section
      ref={rootRef}
      id="estudos"
      className={`portfolio-scene${interactive ? ' portfolio-scene--interactive' : ' portfolio-scene--preparing'}`}
      aria-labelledby="portfolio-title"
      aria-hidden={!interactive}
      data-portfolio-state={interactive ? 'ready' : 'preparing'}
    >
      <header className="portfolio-scene__masthead">
        <a
          className="wordmark"
          href="https://disign.dev"
          aria-label="disign.dev — reiniciar apresentação"
          tabIndex={interactive ? 0 : -1}
        >
          <img className="wordmark__mark" src="/icon.svg" width="16" height="16" alt="" />
          disign.dev
        </a>
      </header>

      <h2 id="portfolio-title" className="sr-only">Estudos visuais</h2>

      <div className="portfolio-scene__lead">
        <AccordionGallery
          {...galleryProps}
          items={portfolioItems}
          restIndex={2}
          className="portfolio-gallery portfolio-gallery--handoff"
          compactExpandRatio={interactive ? 0.66 : 0.93}
          interactive={interactive}
          lockedId={lockedId}
          onSelect={interactive ? onSelect : undefined}
        />
      </div>
    </section>
  );
}
