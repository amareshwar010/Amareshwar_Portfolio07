import { ArrowRight, Award, CheckCircle2, Code2, Layers } from 'lucide-react';
import { aboutHighlights } from '../data/portfolioData';

const iconMap = {
  layers: Layers,
  award: Award,
  code: Code2,
  check: CheckCircle2,
};

export default function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>ABOUT ME</p>
            <h2>
              A developer who learns by <em>building.</em>
            </h2>
          </div>
        </div>

        <div className="about-grid">
          <div className="reveal">
            <p className="large-text">
              I'm a Computer Science and Engineering graduate with hands-on
              foundations in Core Java, Object-Oriented Programming, JDBC, Java
              Servlets, and MySQL.
            </p>
            <p className="body-text">
              Through my Java Full Stack Development training and project work,
              I enjoy building practical, real-world applications that connect
              structured backend logic with responsive frontend interfaces using
              HTML5, CSS3, JavaScript, and Bootstrap 5. I am currently learning
              React.js and Spring Boot to strengthen my full-stack skills.
            </p>
            <a href="#projects" className="text-link">
              Explore my work <ArrowRight size={16} />
            </a>
          </div>

          <div className="about-cards reveal delay-1">
            {aboutHighlights.map((item) => {
              const Icon = iconMap[item.icon] || Layers;
              return (
                <article className="mini-card" key={item.label}>
                  <div className={`mini-icon ${item.accent}`}>
                    <Icon size={20} />
                  </div>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
