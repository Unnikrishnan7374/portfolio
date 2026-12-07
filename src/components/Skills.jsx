import { useEffect, useRef, useState } from 'react';
import { skills } from '../data/portfolioData';

function SkillBar({ name, value, animate }) {
  return (
    <div className="progress">
      <span className="skill">
        <span>{name}</span> <i className="val">{value}%</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ width: animate ? `${value}%` : '0%' }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills section light-background" ref={sectionRef}>
      <div className="container section-title" data-aos="fade-up">
        <h2>Skills</h2>
        <p>{skills.description}</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row skills-content skills-animation">
          <div className="col-lg-6">
            {skills.leftColumn.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.value} animate={animate} />
            ))}
          </div>

          <div className="col-lg-6">
            {skills.rightColumn.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.value} animate={animate} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
