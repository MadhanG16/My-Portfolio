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
  const [theme, setTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  );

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

  useEffect(() => {
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', theme === 'light' ? '#f8fafc' : '#000000');
  }, [theme]);

  const navigate = (event, id) => {
    event.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const position = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('portfolio-theme', nextTheme);
  };

  return (
    <header>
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
        <div className="nav-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true"></i>
          </button>
          <button
            className={`mobile-menu-btn${menuOpen ? ' active' : ''}`}
            id="mobile-menu-btn"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span><span></span>
          </button>
        </div>
        </div>
      </nav>
    </header>
  );
}
