import { profile, credentials } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import GradientMesh from './GradientMesh';
import './Hero.css';

function StatItem({ value, label }) {
  const { ref, text } = useCountUp(value);
  return (
    <div className="hero-stats__item" ref={ref}>
      <span className="hero-stats__value">{text}</span>
      <span className="hero-stats__label">{label}</span>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <GradientMesh />

      <div className="container hero__inner">
        <p className="eyebrow hero__eyebrow">{profile.role}</p>

        <h1 className="hero__heading">
          {profile.heroHeadline.split(' ').map((word, i) =>
            i === 2 || i === 3 ? (
              <span key={i} className="gradient-text">{word} </span>
            ) : (
              <span key={i}>{word} </span>
            )
          )}
        </h1>

        <p className="hero__sub">{profile.tagline}</p>

        <div className="hero__cta">
          <button
            className="btn btn--primary"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View my work
            <span className="btn__arrow">→</span>
          </button>
          <a href={profile.resumeUrl} className="btn btn--secondary" download>
            Download résumé
          </a>
        </div>
      </div>

      <div className="hero-stats">
        <div className="container hero-stats__inner">
          {credentials.map((c) => (
            <StatItem key={c.label} value={c.value} label={c.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
