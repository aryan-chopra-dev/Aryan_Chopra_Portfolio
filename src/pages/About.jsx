import { Link } from 'react-router-dom';
import { experiences } from '../constants';

const About = () => (
  <section className="about-page max-container">
    <div className="section-kicker">05 / ABOUT</div>
    <div className="about-hero-grid">
      <div><h1 className="display-title">Engineering with a <span>security mindset.</span></h1><p className="lead-copy">I’m Aryan Chopra, a 3rd-year B.Tech CSE student at VIT Vellore specialising in Information Security. My work sits at the intersection of software engineering, applied machine learning, generative AI, and practical security.</p></div>
      <div className="about-aside"><span>FOCUS</span><strong>AI systems<br />Backend<br />ML / DS<br />Security</strong></div>
    </div>

    <div className="about-columns">
      <div className="code-card"><div className="code-card-top"><span>profile.config</span><span>● ● ●</span></div><pre>{`name       = "Aryan Chopra"
university  = "VIT Vellore"
degree      = "B.Tech CSE (InfoSec)"
status      = "builder / researcher"
focus       = [
  "GenAI", "RAG", "Backend",
  "Machine Learning", "Security"
]`}</pre></div>
      <div className="about-copy"><h2>Build. Measure. Explain.</h2><p>I like projects where the interesting part is not just the model, but the system around it: retrieval strategy, APIs, databases, evaluation, observability, deployment, and failure handling.</p><p>That shows up repeatedly in the work here—semantic caches, encrypted integrity baselines, calibrated risk models, RAG assistants, multi-agent assessment, and end-to-end full-stack products.</p><div className="skill-cloud">{['Python','Java','C/C++','SQL','TypeScript','React','Next.js','Node.js','FastAPI','PostgreSQL','MongoDB','Docker','RAG','LLMs','FAISS','ChromaDB','XGBoost','PyTorch','TensorFlow','PostGIS'].map((skill) => <span key={skill}>{skill}</span>)}</div></div>
    </div>

    <div className="experience-strip">
      <div><span className="section-kicker">EXPERIENCE</span><h2>Research & applied engineering.</h2></div>
      {experiences.map((experience) => <div key={experience.company_name} className="experience-card"><span>{experience.date}</span><h3>{experience.title}</h3><strong>{experience.company_name}</strong>{experience.points.map((point) => <p key={point}>{point}</p>)}</div>)}
    </div>

    <div className="about-actions"><Link to="/projects" className="solid-button">See the project library ↗</Link><a href="https://github.com/aryan-chopra-dev" target="_blank" rel="noreferrer" className="outline-button">GitHub</a></div>
  </section>
);

export default About;
