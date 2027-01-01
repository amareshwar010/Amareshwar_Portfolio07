import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/portfolioData';

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'java', label: 'Core Java' },
  { id: 'web', label: 'Frontend Web' },
];

function ProjectArt({ project }) {
  if (project.artType === 'portal') {
    return (
      <div className="project-art portal-art">
        <div className="art-top">
          <b>{project.artTag}</b>
          <span>{project.artIndex}</span>
        </div>
        <div className="portal-display">
          <small>API GATEWAY · 7-TABLE MYSQL</small>
          <strong>LOCAL SERVICES</strong>
          <div className="portal-roles">
            <span>Customer</span>
            <span>Provider</span>
            <span>Admin</span>
          </div>
        </div>
        <div className="art-orb" />
      </div>
    );
  }

  if (project.artType === 'car') {
    return (
      <div className="project-art car-art">
        <div className="art-top">
          <b>{project.artTag}</b>
          <span>{project.artIndex}</span>
        </div>
        <div className="car-scene">
          <div className="road" />
          <div className="car-shape">▰</div>
        </div>
        <strong>DRIVEX</strong>
        <small>BOOK · RENT · RETURN</small>
      </div>
    );
  }

  if (project.artType === 'stock') {
    return (
      <div className="project-art stock-art">
        <div className="art-top">
          <b>{project.artTag}</b>
          <span>{project.artIndex}</span>
        </div>
        <div className="stock-title">STOCK MARKET</div>
        <div className="chart-bars" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="stock-pill">CORE JAVA · OOP</div>
      </div>
    );
  }

  return (
    <div className="project-art travel-art">
      <div className="art-top">
        <b>{project.artTag}</b>
        <span>{project.artIndex}</span>
      </div>
      <div className="travel-display">
        <small>RESPONSIVE BUS TRAVEL</small>
        <strong>
          HYD <i>→</i> BLR
        </strong>
        <div className="fake-search">
          <span>From</span>
          <span>To</span>
          <b>SEARCH</b>
        </div>
      </div>
      <div className="art-orb" />
    </div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const scrollRef = useRef(null);

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleScroll = (direction) => {
    const container = scrollRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? container.firstElementChild.getBoundingClientRect().width + 24
      : 400;
    container.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading reveal">
          <div>
            <p>SELECTED PROJECTS</p>
            <h2>
              Things I've <em>created.</em>
            </h2>
          </div>
        </div>

        <div className="projects-toolbar reveal">
          <div className="project-tabs" role="tablist" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`project-tab ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveFilter(filter.id);
                  if (scrollRef.current) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                  }
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="projects-scroll-controls" aria-label="Scroll projects horizontally">
            <button
              type="button"
              className="scroll-arrow-btn"
              onClick={() => handleScroll('left')}
              aria-label="Scroll projects left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="scroll-arrow-btn"
              onClick={() => handleScroll('right')}
              aria-label="Scroll projects right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="projects-horizontal-track" ref={scrollRef}>
          {visibleProjects.map((project) => (
            <article className="project-card project-slide-card reveal show" key={project.id}>
              <ProjectArt project={project} />
              <div className="project-body">
                <div className="project-label">{project.shortLabel}</div>
                <h3>{project.title}</h3>
                <ul className="project-bullets">
                  {project.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="tags">
                  {project.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  {project.githubUrl && (
                    <a
                      className="project-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={15} /> {project.githubLabel}
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      className="project-link live"
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
