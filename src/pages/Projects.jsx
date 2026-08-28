import { useMemo, useState } from 'react';
import { CTA } from '../components';
import { projects, projectNiches } from '../constants';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const inNiche = filter === 'All' || project.niche.includes(filter);
      const searchable = `${project.name} ${project.description} ${project.stack.join(' ')} ${project.niche.join(' ')}`.toLowerCase();
      return inNiche && (!q || searchable.includes(q));
    });
  }, [filter, query]);

  const grouped = {
    SDE: visibleProjects.filter((p) => p.niche.includes('SDE')),
    ML: visibleProjects.filter((p) => p.niche.includes('ML')),
    AI: visibleProjects.filter((p) => p.niche.includes('AI')),
    'Data Science': visibleProjects.filter((p) => p.niche.includes('Data Science')),
  };

  const sectionOrder = filter === 'All' ? ['SDE', 'ML', 'AI', 'Data Science'] : [filter];

  return (
    <section className="projects-page max-container">
      <div className="section-kicker">PROJECT INDEX · {projects.length} REPOSITORIES CURATED</div>
      <div className="projects-hero-row">
        <div>
          <h1 className="display-title">Built across <span>systems, models & data.</span></h1>
          <p className="lead-copy">A deliberately broad engineering portfolio: production-style applications, AI infrastructure, machine learning, analytics, and security systems. Browse by the kind of role you are hiring for.</p>
        </div>
        <div className="projects-side-note">
          <span className="mono-label">PRIMARY_SIGNAL</span>
          <strong>AI × Systems × Security</strong>
          <span>Every card links directly to the source repository.</span>
        </div>
      </div>

      <div className="project-controls">
        <div className="filter-row">
          {projectNiches.map((item) => (
            <button key={item} className={`filter-chip ${filter === item ? 'active' : ''}`} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
        <input className="project-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, technologies, domains…" />
      </div>

      <div className="project-sections">
        {sectionOrder.map((section) => (
          <section key={section} className="project-niche-section">
            <div className="niche-heading-row">
              <div>
                <span className="section-kicker">/ {section.toUpperCase()}</span>
                <h2>{section === 'SDE' ? 'Software Engineering' : section}</h2>
              </div>
              <span className="niche-count">{grouped[section]?.length || 0} projects</span>
            </div>
            <div className="project-grid">
              {(grouped[section] || []).map((project) => <ProjectCard project={project} key={project.slug} />)}
            </div>
          </section>
        ))}
        {visibleProjects.length === 0 && <div className="empty-state">No projects match this filter.</div>}
      </div>

      <div className="all-projects-band">
        <div>
          <span className="section-kicker">/ ALL PROJECTS</span>
          <h2>See the full repository graph.</h2>
          <p>One place for everything—from beginner JavaScript work to multi-stage AI systems and predictive analytics platforms.</p>
        </div>
        <a className="outline-button" href="https://github.com/aryan-chopra-dev?tab=repositories" target="_blank" rel="noreferrer">Open GitHub repositories ↗</a>
      </div>

      <CTA />
    </section>
  );
};

const ProjectCard = ({ project }) => (
  <article className="project-tile">
    <div className="project-tile-top">
      <span className="eyebrow">{project.eyebrow}</span>
      <span className="tile-arrow">↗</span>
    </div>
    <h3>{project.name}</h3>
    <p>{project.description}</p>
    <div className="metric-strip">
      {project.metrics.slice(0, 3).map((metric) => <span key={metric}>{metric}</span>)}
    </div>
    <div className="tag-row">{project.stack.slice(0, 6).map((tech) => <span key={tech}>{tech}</span>)}</div>
    <a href={project.github} target="_blank" rel="noreferrer" className="card-link">View repository <span>↗</span></a>
  </article>
);

export default Projects;
