import { experience } from '../data/content';
import { useStaggerReveal } from '../hooks/useReveal';
import './Experience.css';

export default function Experience() {
  const getRef = useStaggerReveal(experience.length);

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <div className="experience__grid">
          <div className="about__label-col">
            <p className="eyebrow">02 · Experience</p>
          </div>

          <div className="experience__timeline">
            <div className="experience__line" />
            {experience.map((job, i) => (
              <article className="experience__item reveal" key={job.company + i} ref={getRef(i)}>
                <div className="experience__node" />
                <div className="experience__meta">
                  <span className="experience__period">{job.period}</span>
                </div>
                <div className="experience__body glass-panel">
                  <h3 className="experience__role">{job.role}</h3>
                  <p className="experience__company">{job.company}</p>
                  <ul className="experience__points">
                    {job.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
