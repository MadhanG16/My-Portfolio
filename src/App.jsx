import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

function App() {
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
      document.body.style.overflow = 'auto';
    }, 1500);
    document.body.style.overflow = 'hidden';

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 400);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (window.scrollY / height) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    const reveal = () => {
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) el.classList.add('active');
      });
    };
    window.addEventListener('scroll', reveal);
    reveal();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', reveal);
    };
  }, []);

  useEffect(() => {
    if (window.innerWidth <= 768) return;
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame;
    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = `${mouseX - 4}px`;
      dot.style.top = `${mouseY - 4}px`;
    };
    const animate = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = `${ringX - 17.5}px`;
      ring.style.top = `${ringY - 17.5}px`;
      frame = requestAnimationFrame(animate);
    };
    const hoverElements = document.querySelectorAll('a, button, .glass-card, .skill-card, .project-card, .social-icon');
    const enter = () => ring.classList.add('hover');
    const leave = () => ring.classList.remove('hover');
    document.addEventListener('mousemove', move);
    hoverElements.forEach((el) => {
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
    });
    animate();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', move);
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    };
  }, []);

  return (
    <>
      <div className={`loading-screen${loading ? '' : ' hidden'}`} id="loading-screen">
        <div className="loader">
          <div className="loader-text">MADHAN.DEV</div>
          <div className="loader-bar"></div>
        </div>
      </div>
      <div className="cursor-dot"></div>
      <div className="cursor-ring"></div>
      <div className="scroll-progress" style={{ width: `${progress}%` }}></div>
      <Navbar scrolled={scrolled} />
      <Home />
      <Footer />
      <button
        className={`back-to-top${showTop ? ' visible' : ''}`}
        id="back-to-top"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <i className="fas fa-arrow-up"></i>
      </button>
    </>
  );
}

export default App;
