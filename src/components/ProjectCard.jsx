import { useRef } from 'react';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    card.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`);
    card.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  };

  const [colorA, colorB] = project.gradient || ['#7C3AED', '#EC4899'];

  return (
    <article
      className="project-card glass-panel"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--card-grad-a': colorA, '--card-grad-b': colorB }}
    >
      <div className="project-card__glow" />
      
{project.image ? (
  <div className="project-card__image">
    <img
      src={project.image}
      alt={`${project.name} Screenshot`}
      loading="lazy"
    />
  </div>
) : (
  <div
    className="project-card__banner"
    style={{
      background: `linear-gradient(135deg, ${colorA}, ${colorB})`,
    }}
  >
    <span className="project-card__banner-initial">
      {project.name.charAt(0)}
    </span>
  </div>
)}



      <div className="project-card__body">
        <div className="project-card__top">
          <h3 className="project-card__name">{project.name}</h3>
          <span className="project-card__status">{project.status}</span>
        </div>

        <p className="project-card__desc">{project.description}</p>

        <div className="project-card__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="project-card__tag">{tech}</span>
          ))}
        </div>

        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            View source
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              Live demo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
