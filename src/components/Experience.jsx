import { Briefcase } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>INTERNSHIP EXPERIENCE</p>
            <h2>
              My <em>journey.</em>
            </h2>
          </div>
        </div>

        <div className="timeline">
          {experienceData.map((item) => (
            <article className="timeline-row reveal" key={item.index}>
              <div className="timeline-marker" aria-hidden="true">
                <Briefcase size={18} />
              </div>
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.role}</h3>
                <h4>{item.organization}</h4>
                <ul className="timeline-bullets">
                  {item.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
