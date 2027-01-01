import { Award } from 'lucide-react';
import { certificatesData } from '../data/portfolioData';

export default function Certificates() {
  return (
    <section className="section certificates-section" id="certificates">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>CERTIFICATIONS</p>
            <h2>
              Learning, <em>verified.</em>
            </h2>
          </div>
        </div>

        <div className="cert-grid">
          {certificatesData.map((cert) => (
            <article className="cert-card glass-card reveal" key={cert.title}>
              <div className="cert-icon-wrap" aria-hidden="true">
                <Award size={26} />
              </div>
              <div className="cert-info">
                <span className="cert-period">{cert.period}</span>
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
