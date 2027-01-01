import { orbitSkills, skillCategories } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>TECHNICAL SKILLS</p>
            <h2>
              My skills, <em>in motion.</em>
            </h2>
          </div>
        </div>

        <div className="skills-orbit-wrap reveal" aria-hidden="true">
          <div className="skills-orbit orbit-a" />
          <div className="skills-orbit orbit-b" />

          <div className="skills-rotator">
            {orbitSkills.map((skill) => (
              <div key={skill.label} className={`skill-circle ${skill.className}`}>
                {skill.label}
              </div>
            ))}
          </div>

          <div className="skills-center">
            <span>&lt;/&gt;</span>
            <strong>Core Stack</strong>
            <small>JAVA · SQL · WEB</small>
          </div>
        </div>

        <div className="skill-groups-grid reveal delay-1">
          {skillCategories.map((group) => (
            <article className="skill-group" key={group.index}>
              <span className="skill-group-num">{group.index}</span>
              <h3>{group.title}</h3>
              <div className="skill-badges">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className={`skill-badge ${item.includes('(Learning)') ? 'learning' : ''}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
