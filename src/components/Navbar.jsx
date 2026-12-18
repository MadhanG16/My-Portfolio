import { useEffect, useState } from 'react';

const links = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['education', 'Education'],
  ['achievements', 'Achievements'],
  ['contact', 'Contact'],
];

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('.section[id]');
      sections.forEach((section) => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
          setActive(section.id);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const position = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-logo" onClick={(e) => navigate(e, 'hero')}>MG</a>
        <ul className={`nav-links${menuOpen ? ' active' : ''}`} id="nav-links">
          {links.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={(e) => navigate(e, id)}>{label}</a>
            </li>
          ))}
        </ul>
        <button
          className={`mobile-menu-btn${menuOpen ? ' active' : ''}`}
          id="mobile-menu-btn"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  );
}
