import { GraduationCap } from 'lucide-react';
import { trainingData } from '../data/portfolioData';

export default function Training() {
  return (
    <section className="section journey-section" id="training">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>TRAINING</p>
            <h2>
              Continuous <em>learning.</em>
            </h2>
          </div>
        </div>

        <div className="timeline">
          <article className="timeline-row reveal">
            <div className="timeline-marker" aria-hidden="true">
              <GraduationCap size={20} />
            </div>
            <div className="timeline-content">
              <span className="timeline-period">{trainingData.period}</span>
              <h3>{trainingData.program}</h3>
              <h4>{trainingData.organization}</h4>
              <ul className="timeline-bullets">
                {trainingData.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
