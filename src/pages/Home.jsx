import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bird, Island, Plane, Sky } from '../models';
import { Loader } from '../components';
import { projects } from '../constants';
import AbstractKnot from '../components/AbstractKnot';
const Home = () => {
  const [isRotating, setIsRotating] = useState(false);
  const featured = projects.filter((project) => project.featured).slice(0, 6);

  return (
    <div className="home-shell">
      <section className="hero-modern">
        <div className="hero-copy">
          <span className="eyebrow live-eyebrow"><i /> OPEN TO SDE · ML · AI OPPORTUNITIES</span>
          <div className="hero-name-lockup">
            <span className="hero-index">01 / 05</span>
            <h1>Aryan<br /><em>Chopra.</em></h1>
          </div>
          <p className="hero-manifesto">Information Security student building <strong>AI systems, backend products, and data-driven software</strong>—with a security-first engineering mindset.</p>
          <div className="hero-actions">
            <Link to="/projects" className="solid-button">Explore work ↗</Link>
            <a href="https://drive.google.com/file/d/1VlJ7X2JxqzmE7NuZLFGOoeg-NAGiuDen/view?usp=sharing" target="_blank" rel="noreferrer" className="outline-button">Resume</a>
          </div>
          <div className="hero-stats-modern">
            <div><span>8.95</span><small>CGPA</small></div>
            <div><span>16+</span><small>Projects indexed</small></div>
            <div><span>AI × SDE</span><small>Core direction</small></div>
          </div>
        </div>
        
        <div className="hero-visual">
  <AbstractKnot />
</div>
      </section>

      <section className="manifesto-section">
        <div className="section-kicker">02 / PROFILE</div>
        <div className="manifesto-grid">
          <h2>Not just “AI”.<br /><span>End-to-end engineering.</span></h2>
          <div className="manifesto-copy">
            <p>From secure Node.js APIs and MongoDB-backed services to RAG pipelines, computer vision, PostGIS analytics, and agentic systems, the portfolio is intentionally built around complete problem-solving rather than isolated model demos.</p>
            <div className="capability-grid">
              {['Software Engineering', 'Machine Learning', 'Generative AI', 'Data Science', 'Information Security', 'MLOps / Deployment'].map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="section-topline"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Projects with engineering depth.</h2></div><Link to="/projects" className="text-link">View all projects ↗</Link></div>
        <div className="featured-grid">
          {featured.map((project, index) => <FeaturedCard key={project.slug} project={project} index={index} />)}
        </div>
      </section>

      
    </div>
  );
};

const FeaturedCard = ({ project, index }) => (
  <article className={`featured-card card-${index + 1}`}>
    <div className="featured-meta"><span>{String(index + 1).padStart(2, '0')}</span><span>{project.eyebrow}</span></div>
    <h3>{project.name}</h3>
    <p>{project.impact}</p>
    <div className="featured-tags">{project.niche.map((niche) => <span key={niche}>{niche}</span>)}</div>
    <a href={project.github} target="_blank" rel="noreferrer">Repository ↗</a>
  </article>
);

export default Home;
