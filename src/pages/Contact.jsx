import { useState } from 'react';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = 'aryan.chopra.dev@gmail.com';
  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return <section className="contact-page max-container">
    <div className="section-kicker">06 / CONTACT</div>
    <div className="contact-hero"><div><h1 className="display-title">Let’s build something <span>worth shipping.</span></h1><p className="lead-copy">For internships, research collaborations, backend / AI engineering roles, or interesting technical problems, reach out directly.</p></div><div className="contact-stamp">OPEN<br />TO<br />WORK</div></div>
    <div className="contact-grid">
      <button className="contact-card email-card" onClick={copyEmail}><span className="contact-label">EMAIL</span><strong>{copied ? 'Copied to clipboard' : email}</strong><small>{copied ? 'Paste it anywhere.' : 'Click to copy address.'}</small></button>
      <a className="contact-card" href="https://github.com/aryan-chopra-dev" target="_blank" rel="noreferrer"><span className="contact-label">GITHUB</span><strong>@aryan-chopra-dev</strong><small>Source, experiments & projects ↗</small></a>
      <a className="contact-card" href="https://www.linkedin.com/in/aryan-chopra-dev/" target="_blank" rel="noreferrer"><span className="contact-label">LINKEDIN</span><strong>linkedin.com/in/aryan-chopra-dev</strong><small>Professional profile ↗</small></a>
      <a className="contact-card" href="https://drive.google.com/file/d/1OPJbi8uGGdf5xIf85i4ntfHcXrMWqrs0/view?usp=drive_link" target="_blank" rel="noreferrer"><span className="contact-label">RESUME</span><strong>Open CV / Resume</strong><small>Current profile ↗</small></a>
    </div>
  </section>;
};
export default Contact;
