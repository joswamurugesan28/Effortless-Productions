import { createContext, useContext, useLayoutEffect } from 'react';
import gsap from 'gsap';

export const RouteTransitionContext = createContext({
  navigateWithTransition: null,
});

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}

export function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function playCurtainEnter(curtainEl, onMidpoint) {
  if (!curtainEl || prefersReducedMotion()) {
    onMidpoint();
    return;
  }

  const emblemEl = curtainEl.querySelector('.route-curtain__emblem');
  const labelEl = curtainEl.querySelector('.route-curtain__label');

  gsap.killTweensOf([curtainEl, emblemEl, labelEl]);

  gsap.set(curtainEl, {
    autoAlpha: 1,
    clipPath: 'inset(100% 0% 0% 0%)',
    pointerEvents: 'auto',
  });
  if (emblemEl) gsap.set(emblemEl, { opacity: 0, scale: 0.88 });
  if (labelEl) gsap.set(labelEl, { opacity: 0, y: 6 });

  const tl = gsap.timeline({
    onComplete: onMidpoint,
  });

  tl.to(curtainEl, {
    clipPath: 'inset(0% 0% 0% 0%)',
    duration: 0.38,
    ease: 'power3.inOut',
  });

  if (emblemEl) {
    tl.to(
      emblemEl,
      {
        opacity: 1,
        scale: 1,
        duration: 0.24,
        ease: 'power2.out',
      },
      '-=0.14'
    );
  }

  if (labelEl) {
    tl.to(
      labelEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: 'power2.out',
      },
      '<'
    );
  }
}

export function playCurtainExit(curtainEl, { fromPopstate = false } = {}) {
  if (!curtainEl || prefersReducedMotion()) return;

  const emblemEl = curtainEl.querySelector('.route-curtain__emblem');
  const labelEl = curtainEl.querySelector('.route-curtain__label');

  gsap.killTweensOf([curtainEl, emblemEl, labelEl]);

  if (fromPopstate) {
    gsap.set(curtainEl, {
      autoAlpha: 1,
      clipPath: 'inset(0% 0% 0% 0%)',
      pointerEvents: 'none',
    });
    if (emblemEl) gsap.set(emblemEl, { opacity: 0.85, scale: 1 });
    if (labelEl) gsap.set(labelEl, { opacity: 0.75, y: 0 });
  }

  const tl = gsap.timeline({
    onComplete: () => {
      gsap.set(curtainEl, {
        autoAlpha: 0,
        pointerEvents: 'none',
        clearProps: 'clipPath',
      });
    },
  });

  if (emblemEl) {
    tl.to(emblemEl, {
      opacity: 0,
      scale: 0.94,
      duration: 0.18,
      ease: 'power2.in',
    });
  }

  if (labelEl) {
    tl.to(
      labelEl,
      {
        opacity: 0,
        y: -4,
        duration: 0.16,
        ease: 'power2.in',
      },
      '<'
    );
  }

  tl.to(
    curtainEl,
    {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 0.42,
      ease: 'power3.out',
    },
    fromPopstate ? 0.06 : '-=0.06'
  );
}

export function usePageTransition(pageRef, dependencyKey) {
  useLayoutEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          pageEl,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: 0.14,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [pageRef, dependencyKey]);
}
