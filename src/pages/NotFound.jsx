import { useRef } from 'react';
import { ArrowLeft } from 'lucide-react';
import { usePageTransition } from '../animations/transitionAnimations';
import { PageMeta } from '../components/ui/PageMeta';
import { EpEmblem } from '../components/ui/EpEmblem';
import { Eyebrow } from '../components/ui/Eyebrow';
import { TransitionLink } from '../components/ui/TransitionLink';
import './NotFound.css';

export function NotFound() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'not-found');

  return (
    <section
      ref={pageRef}
      className="not-found"
      aria-labelledby="not-found-title"
    >
      <PageMeta
        title="404 — Unmapped Threshold"
        description="The requested page could not be found on Effortless Productions."
      />

      <div className="container not-found__inner">
        <div className="not-found__visual">
          <EpEmblem variant="monogram" size={64} animated triggerOnScroll={false} />
          <span className="not-found__code" aria-hidden="true">
            404
          </span>
          <span className="not-found__coords">
            Unmapped Threshold · Effortless Productions
          </span>
        </div>

        <div className="not-found__body">
          <Eyebrow>Error 404 / Lost Architecture</Eyebrow>
          <h1 id="not-found-title" className="not-found__title">
            This world has not been shaped yet.
          </h1>
          <p className="not-found__copy">
            The route you followed lies beyond the mapped studio threshold. Return
            to the opening corridor to continue exploring Effortless Productions.
          </p>
          <TransitionLink to="/" className="not-found__cta" data-magnetic>
            <ArrowLeft size={15} strokeWidth={1.5} aria-hidden="true" />
            <span>Return to Home</span>
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
