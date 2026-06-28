import { useEffect, useState } from 'react';
import { testimonials } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import './Testimonials.css';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const revealRef = useReveal();

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  if (!testimonials || testimonials.length === 0) return null;

  const current = testimonials[active];

  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <div className="testimonials__grid reveal" ref={revealRef}>
          <div className="about__label-col">
            <p className="eyebrow">05 · Testimonials</p>
          </div>

          <div className="testimonials__content">
            <h2 className="testimonials__heading">
              What people <span className="gradient-text">say</span>
            </h2>

            <div className="testimonial-card glass-panel">
              <span className="testimonial-card__quote-mark">"</span>
              <p className="testimonial-card__quote">{current.quote}</p>
              <div className="testimonial-card__author">
                <div className="testimonial-card__avatar">
                  {current.name.charAt(0)}
                </div>
                <div>
                  <p className="testimonial-card__name">{current.name}</p>
                  <p className="testimonial-card__role">{current.role}</p>
                </div>
              </div>
            </div>

            <div className="testimonials__dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
