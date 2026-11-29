
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* Background decoration */}
      <div className="hero-glow" />

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-mark">vr.</span>
          <span className="brand-name">
            VR Web Studio
            <small>DESIGN. DEVELOP. GROW.</small>
          </span>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-cta">
          Let's Talk <span>↗</span>
        </a>
      </nav>

      {/* Hero content */}
      <div className="hero-container">
        <div className="hero-content">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            YOUR DIGITAL PARTNER
          </div>

          <h1>
            We build websites
            <br />
            that make your
            <br />
            business <span className="highlight">stand out.</span>
          </h1>

          <p className="hero-description">
            Your business deserves more than just a website.
            We create thoughtful, modern digital experiences
            that turn visitors into customers and ideas into reality.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="primary-btn">
              Start a Project <span>↗</span>
            </a>

            <a href="#work" className="secondary-btn">
              Explore Our Work <span>→</span>
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line" />
            <span>Thoughtfully designed. Carefully developed.</span>
          </div>
        </div>

        {/* Right side visual */}
        <div className="hero-visual">
          <div className="visual-circle circle-one" />
          <div className="visual-circle circle-two" />

          <div className="browser-window">
            <div className="browser-top">
              <div className="browser-dots">
                <span />
                <span />
                <span />
              </div>
              <div className="browser-address">
                yourbusiness.com
              </div>
              <span className="browser-menu">•••</span>
            </div>

            <div className="browser-content">
              <div className="preview-nav">
                <strong>STUDIO.</strong>
                <span>HOME &nbsp; ABOUT &nbsp; CONTACT</span>
              </div>

              <div className="preview-body">
                <span className="preview-label">
                  A NEW WAY TO EXPERIENCE
                </span>

                <h2>
                  Make your
                  <br />
                  business <i>unforgettable.</i>
                </h2>

                <p>
                  Beautiful digital experiences
                  built around your business.
                </p>

                <div className="preview-button">
                  Discover More ↗
                </div>

                <div className="preview-shapes">
                  <div className="shape shape-large" />
                  <div className="shape shape-small" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating information card */}
          <div className="floating-card">
            <div className="floating-icon">✳</div>
            <div>
              <strong>Made for your business</strong>
              <span>Design meets functionality.</span>
            </div>
          </div>

          <div className="visual-caption">
            <span>01 / DIGITAL EXPERIENCES</span>
            <span>DESIGNED WITH PURPOSE ↗</span>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="hero-bottom">
        <span>INDEPENDENT WEB STUDIO</span>
        <span className="bottom-center">
          BUILDING DIGITAL EXPERIENCES THAT MATTER
        </span>
        <a href="#services">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </div>
    </section>
  );
}
