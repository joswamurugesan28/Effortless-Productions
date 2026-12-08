import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const pointerQuery = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    if (!pointerQuery.matches) return undefined;

    const cursorEl = cursorRef.current;
    if (!cursorEl) return undefined;

    const xTo = gsap.quickTo(cursorEl, 'x', {
      duration: 0.22,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(cursorEl, 'y', {
      duration: 0.22,
      ease: 'power3.out',
    });

    const handleMove = (event) => {
      setVisible(true);
      xTo(event.clientX);
      yTo(event.clientY);

      const target = event.target;
      if (target instanceof Element) {
        if (target.closest('[data-cursor="project"]')) {
          setMode('project');
        } else if (target.closest('a, button, [data-magnetic]')) {
          setMode('link');
        } else {
          setMode('default');
        }
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setMode('default');
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${visible ? 'custom-cursor--visible' : ''} ${
        mode === 'link' ? 'custom-cursor--link' : ''
      } ${mode === 'project' ? 'custom-cursor--project' : ''}`.trim()}
      aria-hidden="true"
    >
      <span className="custom-cursor__label">Explore</span>
    </div>
  );
}
