import { NavLink } from 'react-router-dom';

const Navbar = () => (
  <header className="modern-nav">
    <NavLink to="/" className="nav-brand"><span>AC</span><small>ENGINEER / BUILDER</small></NavLink>
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/projects">Projects</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
    <a href="https://github.com/aryan-chopra-dev" target="_blank" rel="noreferrer" className="nav-github">GitHub ↗</a>
  </header>
);
export default Navbar;
