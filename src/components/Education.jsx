import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>EDUCATION</p>
            <h2>
              Building the <em>foundation.</em>
            </h2>
          </div>
        </div>

        {educationData.map((edu, idx) => (
          <div
            key={edu.degree}
            className={edu.primary ? 'education-layout' : 'education-secondary-wrap'}
          >
            <div
              className={`education-main glass-card reveal ${idx > 0 ? 'delay-1' : ''}`}
            >
              <div className="edu-year">{edu.period}</div>
              <div className={`edu-circle ${edu.primary ? '' : 'edu-circle-alt'}`}>
                <span>{edu.score}</span>
                <small>{edu.scoreLabel}</small>
              </div>
              <div className="edu-info">
                <p>{edu.degree}</p>
                <h3>{edu.field}</h3>
                <span>{edu.institution}</span>
              </div>
            </div>

            {edu.coursework.length > 0 && (
              <div className="coursework reveal delay-1">
                <span>COURSEWORK</span>
                <div className="course-pills">
                  {edu.coursework.map((course) => (
                    <b key={course}>{course}</b>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
