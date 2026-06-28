import { useEffect, useRef } from 'react';

/**
 * Attaches an IntersectionObserver to the returned ref. When the element
 * scrolls into view, adds the `is-visible` class (see .reveal in index.css).
 * Unobserves after first reveal so it doesn't re-trigger on scroll-back.
 */
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}

/**
 * Same as useReveal but for a list of items that should stagger in.
 * Returns a ref callback to attach to each item plus its index.
 */
export function useStaggerReveal(count, threshold = 0.1) {
  const refs = useRef([]);
  refs.current = Array(count)
    .fill()
    .map((_, i) => refs.current[i] || null);

  useEffect(() => {
    const observers = [];

    refs.current.forEach((el, i) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                entry.target.classList.add('is-visible');
              }, i * 80);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold, rootMargin: '0px 0px -40px 0px' }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [count, threshold]);

  return (index) => (el) => {
    refs.current[index] = el;
  };
}
