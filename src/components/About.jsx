import { profile } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import './About.css';

export default function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="about__grid reveal" ref={revealRef}>
          <div className="about__label-col">
            <p className="eyebrow">01 · About</p>
          </div>

          <div className="about__content">
            <h2 className="about__heading">
              Background <span className="gradient-text">that shapes how I build</span>
            </h2>
            <p className="about__para">
              I got into development through web technologies and have since focused on building full-stack applications using the MERN stack (MongoDB, Express.js, React, and Node.js). I enjoy solving real-world problems by creating scalable, user-friendly applications and turning ideas into products that people can actually use.
            </p>
            <p className="about__para">
              One of the most valuable learning experiences for me was developing and deploying client projects from end to end, including frontend development, backend APIs, database management, and cloud deployment. I'm looking for opportunities where I can continue growing as a Full Stack Developer, collaborate with talented teams, and contribute to building impactful software products.
            </p>

            <dl className="about__facts">
              <div className="about__fact">
                <dt>Location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div className="about__fact">
                <dt>Email</dt>
                <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
              </div>
            </dl>
          </div>

          <div className="about__visual glass-panel">
            <div className="about__visual-glow" />
            <p className="about__visual-label">focus.json</p>
            <pre className="about__code">
              {`{
  "currently": "open to roles",
  "interests": [
    "distributed systems",
    "dev tooling",
    "clean APIs"
  ],
  "next_learning": "rust"
}`}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
