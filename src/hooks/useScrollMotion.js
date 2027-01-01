import { useEffect, useState } from 'react';

/**
 * Retourne si l'utilisateur préfère réduire les animations.
 */
function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Calcule la progression normalisée (0 -> 1) d'une section lorsqu'elle traverse
 * la fenêtre, et met à jour une variable CSS `--progress` directement sur le nœud
 * (60fps sans re-rendu React).
 */
export function useScrollProgressVar(ref, cssVar = '--progress') {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) {
      if (el) el.style.setProperty(cssVar, '0');
      return;
    }

    let rafId = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = Math.max(1, el.offsetHeight - vh);
      const raw = -rect.top / total;
      const clamped = Math.max(0, Math.min(1, raw));
      el.style.setProperty(cssVar, clamped.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [ref, cssVar]);
}

/**
 * Calcule la progression (0 -> 1) d'entrée/sortie du Hero pour un effet
 * parallaxe doux sur le portrait et la typographie.
 */
export function useHeroScrollVar(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let rafId = null;

    const update = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const h = Math.max(1, el.offsetHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / (h * 0.9)));
      el.style.setProperty('--hero-p', progress.toFixed(4));
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [ref]);
}

/**
 * Retourne un booléen indiquant si l'écran est large (desktop >= 1024px)
 * pour activer les animations sticky scroll-linked uniquement là où elles
 * offrent une expérience confortable.
 */
export function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isDesktop;
}
