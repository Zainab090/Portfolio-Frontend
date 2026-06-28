import { skills } from '../data/content';
import { useStaggerReveal } from '../hooks/useReveal';
import SkillBar from './SkillBar';
import './Skills.css';

export default function Skills() {
  const getRef = useStaggerReveal(skills.length);

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <div className="skills__grid-outer">
          <div className="about__label-col">
            <p className="eyebrow">03 · Skills</p>
          </div>

          <div className="skills__content">
            <h2 className="skills__heading">
              What I <span className="gradient-text">work with</span>
            </h2>
            <div className="skills__grid">
              {skills.map((group, i) => (
                <div className="skills__group glass-panel reveal" key={group.category} ref={getRef(i)}>
                  <p className="skills__category">{group.category}</p>
                  {group.items.map((item) => (
                    <SkillBar key={item.name} name={item.name} level={item.level} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
