import { ArrowRight, Download, Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';
import portraitImg from '../assets/images/amareshwar.jpeg';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-blob blob-left" aria-hidden="true" />
      <div className="hero-blob blob-right" aria-hidden="true" />

      <div className="container">
        <div className="hero-grid">
          <div className="hero-content reveal show">
            <div className="hello-pill">
              <span className="status-dot" />
              {profile.status}
            </div>

            <h1>
              <span className="hero-intro">Hi, I'm</span>
              <span className="hero-name">{profile.name}</span>
            </h1>

            <p className="hero-role">{profile.roleLine}</p>

            <div className="hero-tech" aria-label="Core technologies">
              {profile.heroTech.map((tech, idx) => (
                <span key={tech} className="hero-tech-item">
                  {idx > 0 && <i aria-hidden="true" />}
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <p className="hero-text">{profile.intro}</p>

            <div className="hero-buttons">
              <a className="gradient-btn" href="#projects">
                View My Projects <ArrowRight size={16} />
              </a>
              <a
                className="outline-btn"
                href={profile.resumePath}
                download="Amareshwar_Resume.pdf"
              >
                Download Resume <Download size={16} />
              </a>
              <a className="outline-btn" href="#contact">
                Contact Me <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <span className="social-icon">
                  <Github size={14} />
                </span>
                GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span className="social-icon in">
                  <Linkedin size={14} />
                </span>
                LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>
                <span className="social-icon mail">
                  <Mail size={14} />
                </span>
                Email
              </a>
            </div>
          </div>

          <div className="hero-photo-area reveal show delay-1">
            <div className="orbit-decoration orbit-outer" aria-hidden="true" />
            <div className="orbit-decoration orbit-middle" aria-hidden="true" />
            <div className="orbit-dot dot-one" aria-hidden="true" />
            <div className="orbit-dot dot-two" aria-hidden="true" />
            <div className="orbit-dot dot-three" aria-hidden="true" />

            <div className="photo-halo" aria-hidden="true" />
            <div className="photo-card">
              <img src={portraitImg} alt="Amareshwar — Java Full Stack Developer" />
            </div>
          </div>
        </div>

        <div className="hero-scroll" aria-hidden="true">
          <span>SCROLL TO EXPLORE</span>
          <div className="scroll-line">
            <span />
          </div>
          <span>{profile.location.toUpperCase()}</span>
        </div>
      </div>
    </section>
  );
}
