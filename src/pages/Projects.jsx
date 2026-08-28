import { useMemo, useState } from 'react';
import { CTA } from '../components';
import { projects, projectNiches } from '../constants';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');

  /*
   * IMPORTANT:
   * Every project exists only ONCE in constants/projects.js.
   *
   * "All" simply returns the complete projects array.
   *
   * For a specific niche, we filter the same master array
   * instead of grouping projects into multiple sections.
   */
  const visibleProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesNiche =
        filter === 'All' || project.niche.includes(filter);

      const searchable = [
        project.name,
        project.description,
        project.eyebrow,
        project.impact,
        ...(project.stack || []),
        ...(project.niche || []),
        ...(project.metrics || []),
        ...(project.highlights || []),
      ]
        .join(' ')
        .toLowerCase();

      const matchesSearch = !q || searchable.includes(q);

      return matchesNiche && matchesSearch;
    });
  }, [filter, query]);

  return (
    <section className="projects-page max-container">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="section-kicker">
        PROJECT INDEX · {projects.length} REPOSITORIES CURATED
      </div>

      <div className="projects-hero-row">
        <div>
          <h1 className="display-title">
            Built across{' '}
            <span>systems, models & data.</span>
          </h1>

          <p className="lead-copy">
            A deliberately broad engineering portfolio covering
            software engineering, artificial intelligence, machine
            learning, data science, security, and full-stack systems.
            Browse the work by the kind of role you are hiring for.
          </p>
        </div>

        <div className="projects-side-note">
          <span className="mono-label">PRIMARY_SIGNAL</span>

          <strong>
            AI × Systems × Security
          </strong>

          <span>
            Every project appears once in the master portfolio
            and can belong to multiple hiring niches.
          </span>
        </div>
      </div>


      {/* =====================================================
          FILTER + SEARCH
      ====================================================== */}

      <div className="project-controls">

        <div className="filter-row">

          {projectNiches.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-chip ${
                filter === item ? 'active' : ''
              }`}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}

        </div>

        <input
          className="project-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search projects, technologies, domains…"
          aria-label="Search projects"
        />

      </div>


      {/* =====================================================
          RESULTS HEADER
      ====================================================== */}

      <div className="projects-results-header">

        <div>
          <span className="section-kicker">
            / {filter === 'All' ? 'ALL PROJECTS' : filter.toUpperCase()}
          </span>

          <h2>
            {filter === 'All'
              ? 'Complete project archive.'
              : `${filter} projects.`}
          </h2>
        </div>

        <div className="projects-results-count">
          <strong>{visibleProjects.length}</strong>
          <span>
            {visibleProjects.length === 1
              ? 'PROJECT'
              : 'PROJECTS'}
          </span>
        </div>

      </div>


      {/* =====================================================
          PROJECT GRID
          
          IMPORTANT:
          There is NO grouping here.
          
          This is the key fix for the duplicated "All" view.
          Every project from visibleProjects is rendered exactly
          once.
      ====================================================== */}

      {visibleProjects.length > 0 ? (
        <div className="project-grid">

          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              activeFilter={filter}
            />
          ))}

        </div>
      ) : (
        <div className="empty-state">
          <strong>No projects found.</strong>

          <span>
            Try another technology, project name, or niche.
          </span>

          <button
            type="button"
            className="text-link empty-reset"
            onClick={() => {
              setFilter('All');
              setQuery('');
            }}
          >
            Reset filters ↗
          </button>
        </div>
      )}


      {/* =====================================================
          PROJECT STATEMENT
      ====================================================== */}

      <div className="all-projects-band">

        <div>

          <span className="section-kicker">
            / REPOSITORY PHILOSOPHY
          </span>

          <h2>
            One project.
            <br />
            Multiple engineering angles.
          </h2>

          <p>
            A project can demonstrate software engineering,
            machine learning, AI, or data-science skills at the
            same time. The portfolio therefore stores each
            project once and uses niche metadata for filtering.
          </p>

        </div>

        <a
          className="outline-button"
          href="https://github.com/aryan-chopra-dev?tab=repositories"
          target="_blank"
          rel="noreferrer"
        >
          Open GitHub repositories ↗
        </a>

      </div>


      <CTA />

    </section>
  );
};


/* ============================================================
   PROJECT CARD
============================================================ */

const ProjectCard = ({
  project,
  index,
  activeFilter,
}) => {

  /*
   * When viewing a niche, show that niche first.
   *
   * Example:
   *
   * Margdarshak AI
   * [AI] [SDE] [Data Science]
   *
   * If AI is selected:
   *
   * [AI] [SDE] [Data Science]
   *
   * AI gets the visual emphasis through the active-filter class.
   */

  const orderedNiches = useMemo(() => {

    if (activeFilter === 'All') {
      return project.niche;
    }

    return [
      activeFilter,
      ...project.niche.filter(
        (niche) => niche !== activeFilter
      ),
    ];

  }, [project.niche, activeFilter]);


  return (
    <article className="project-tile">

      {/* TOP META */}

      <div className="project-tile-top">

        <span className="eyebrow">
          {project.eyebrow}
        </span>

        <span className="tile-number">
          {String(index + 1).padStart(2, '0')}
        </span>

      </div>


      {/* PROJECT TITLE */}

      <h3>
        {project.name}
      </h3>


      {/* DESCRIPTION */}

      <p>
        {project.description}
      </p>


      {/* IMPACT */}

      {project.impact && (
        <div className="project-impact">
          <span className="mono-label">
            IMPACT
          </span>

          <strong>
            {project.impact}
          </strong>
        </div>
      )}


      {/* METRICS */}

      {project.metrics?.length > 0 && (
        <div className="metric-strip">

          {project.metrics
            .slice(0, 3)
            .map((metric) => (
              <span key={metric}>
                {metric}
              </span>
            ))}

        </div>
      )}


      {/* TECHNOLOGIES */}

      <div className="tag-row">

        {project.stack
          .slice(0, 6)
          .map((tech) => (
            <span key={tech}>
              {tech}
            </span>
          ))}

      </div>


      {/* NICHES */}

      <div className="project-niches">

        {orderedNiches.map((niche) => (
          <span
            key={niche}
            className={
              activeFilter === niche
                ? 'project-niche-active'
                : ''
            }
          >
            {niche}
          </span>
        ))}

      </div>


      {/* GITHUB */}

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="card-link"
      >
        View repository
        <span>↗</span>
      </a>

    </article>
  );
};


export default Projects;