import { projects } from '../data/content';
import { useStaggerReveal } from '../hooks/useReveal';
import ProjectCard from './ProjectCard';
import GithubStats from './GithubStats';
import './Projects.css';

export default function Projects() {
  const getRef = useStaggerReveal(projects.length);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <div className="projects__grid-outer">
          <div className="about__label-col">
            <p className="eyebrow">04 · Work</p>
          </div>

          <div className="projects__content">
            <h2 className="projects__heading">
              Selected <span className="gradient-text">projects</span>
            </h2>

            <div className="projects__list">
              {projects.map((project, i) => (
                <div className="reveal" key={project.id} ref={getRef(i)}>
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>

            <GithubStats />
          </div>
        </div>
      </div>
    </section>
  );
}
