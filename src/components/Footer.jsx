export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Madhan G</h3>
            <p>Python Developer &amp; Full Stack Learner based in Madurai, Tamil Nadu. Passionate about building scalable web applications and solving real-world problems through technology.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://www.linkedin.com/in/madhan1608" target="_blank" rel="noopener">LinkedIn</a></li>
              <li><a href="https://github.com/MadhanG16" target="_blank" rel="noopener">GitHub</a></li>
              <li><a href="https://www.instagram.com/__.mxxthxn.__?igsh=ZmF2ZDdhNnM0aGc2" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="mailto:madhang.1608@gmail.com">Email</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">&copy; 2026 Madhan G. Crafted with <i className="fas fa-heart" style={{ color: '#f32edb' }}></i>.</p>
          <div className="footer-social">
            <a href="https://www.linkedin.com/in/madhan1608" target="_blank" rel="noopener" className="footer-social-icon" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://github.com/MadhanG16" target="_blank" rel="noopener" className="footer-social-icon" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://www.instagram.com/__.mxxthxn.__?igsh=ZmF2ZDdhNnM0aGc2" target="_blank" rel="noopener" className="footer-social-icon" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
