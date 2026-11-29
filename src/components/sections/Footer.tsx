
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Main footer */}
        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="footer-logo-mark">vr.</span>
              <span className="footer-logo-name">
                VR Web Studio
                <small>DESIGN. DEVELOP. GROW.</small>
              </span>
            </a>

            <p>
              We create thoughtful digital experiences
              that help businesses build their presence
              and grow online.
            </p>

            <span className="footer-brand-note">
              MADE WITH PURPOSE. BUILT FOR GROWTH.
            </span>
          </div>

          {/* Navigation */}
          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#work">Our Work</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Services */}
          <div className="footer-column">
            <h4>WHAT WE DO</h4>
            <a href="#services">Business Websites</a>
            <a href="#services">Landing Pages</a>
            <a href="#services">E-Commerce</a>
            <a href="#services">Website Redesign</a>
          </div>

          {/* Contact */}
          <div className="footer-column footer-contact">
            <h4>LET'S CONNECT</h4>

            <p>
              Have an idea? Let's turn it into
              something meaningful.
            </p>

            <a href="#contact" className="footer-contact-link">
              Start a Project <span>↗</span>
            </a>

            <div className="footer-socials">
              {/* Replace # with actual social URLs */}
              <a href="#" aria-label="Instagram">ig</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="GitHub">gh</a>
            </div>
          </div>

        </div>

        {/* Footer bottom */}
        <div className="footer-bottom">
          <p>
            © 2026 VR Web Studio. All rights reserved.
          </p>

          <div className="footer-bottom-center">
            <span>DESIGNED WITH INTENTION.</span>
          </div>

          <a href="#home" className="back-to-top">
            BACK TO TOP <span>↑</span>
          </a>
        </div>

      </div>
    </footer>
  );
}
