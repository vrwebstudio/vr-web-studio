
import "./Work.css";

const projects = [
  {
    number: "01",
    name: "The Olive Table",
    category: "RESTAURANT WEBSITE",
    description:
      "A refined digital dining experience designed to bring a restaurant's atmosphere, menu and identity online.",
    tags: ["Web Design", "Responsive UI"],
    type: "restaurant",
    status: "Concept Project",
    href: "", // Add deployed URL later
  },
  {
    number: "02",
    name: "Flowspace",
    category: "SAAS LANDING PAGE",
    description:
      "A modern SaaS product landing page focused on clear messaging, product presentation and conversions.",
    tags: ["Landing Page", "UI Design"],
    type: "saas",
    status: "Concept Project",
    href: "",
  },
  {
    number: "03",
    name: "Elevate Fitness",
    category: "FITNESS WEBSITE",
    description:
      "A bold fitness website concept showcasing memberships, training programs and an energetic brand identity.",
    tags: ["Business Website", "Responsive UI"],
    type: "fitness",
    status: "Concept Project",
    href: "",
  },
  {
    number: "04",
    name: "The Estate Co.",
    category: "REAL ESTATE WEBSITE",
    description:
      "A sophisticated property website concept with elegant layouts and a focus on property discovery.",
    tags: ["Real Estate", "Web Design"],
    type: "realestate",
    status: "Concept Project",
    href: "",
  },
];

function ProjectPreview({ type }: { type: string }) {
  return (
    <div className={`project-preview preview-${type}`}>
      {type === "restaurant" && (
        <div className="restaurant-preview">
          <div className="restaurant-nav">
            <strong>THE OLIVE TABLE.</strong>
            <span>MENU &nbsp; STORY &nbsp; RESERVE</span>
          </div>
          <div className="restaurant-body">
            <span>FRESH. LOCAL. SEASONAL.</span>
            <h3>
              A taste of
              <br />
              <i>something special.</i>
            </h3>
            <p>Thoughtfully prepared, beautifully served.</p>
            <div className="restaurant-button">EXPLORE MENU ↗</div>
            <div className="restaurant-food">
              <div className="food-plate">
                <div className="food-center" />
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "saas" && (
        <div className="saas-preview">
          <div className="saas-nav">
            <strong>flowspace.</strong>
            <span>Product &nbsp; Solutions &nbsp; Pricing</span>
          </div>
          <div className="saas-body">
            <span className="saas-pill">WORK SMARTER, NOT HARDER</span>
            <h3>
              Everything in
              <br />
              <span>one workspace.</span>
            </h3>
            <p>Bring your team's work together.</p>
            <div className="saas-button">Get Started Free ↗</div>
            <div className="saas-dashboard">
              <div className="dashboard-sidebar" />
              <div className="dashboard-main">
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      )}

      {type === "fitness" && (
        <div className="fitness-preview">
          <div className="fitness-nav">
            <strong>ELEVATE<span>.</span></strong>
            <span>TRAIN &nbsp; PROGRAMS &nbsp; ABOUT</span>
          </div>
          <div className="fitness-body">
            <span>BUILT DIFFERENT. TRAIN DIFFERENT.</span>
            <h3>
              YOUR
              <br />
              <i>STRONGER</i>
              <br />
              STARTS HERE.
            </h3>
            <div className="fitness-button">START YOUR JOURNEY ↗</div>
            <div className="fitness-decoration">E</div>
          </div>
        </div>
      )}

      {type === "realestate" && (
        <div className="estate-preview">
          <div className="estate-nav">
            <strong>THE ESTATE CO.</strong>
            <span>PROPERTIES &nbsp; ABOUT &nbsp; CONTACT</span>
          </div>
          <div className="estate-body">
            <span>FIND YOUR PLACE</span>
            <h3>
              Spaces that
              <br />
              <i>feel like home.</i>
            </h3>
            <p>Discover thoughtfully selected properties.</p>
            <div className="estate-building">
              <div className="building-main">
                <div />
                <div />
                <div />
                <div />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Work() {
  return (
    <section className="work-section" id="work">
      <div className="work-container">

        <div className="work-header">
          <div>
            <div className="work-eyebrow">
              <span />
              OUR CREATIVE PLAYGROUND
            </div>

            <h2>
              Ideas brought
              <br />
              to <span>digital life.</span>
            </h2>
          </div>

          <div className="work-intro">
            <p>
              A glimpse into what we can create. Explore our
              self-initiated concepts across different industries.
            </p>
            <span className="work-count">04 CONCEPT PROJECTS</span>
          </div>
        </div>

        <div className="work-grid">
          {projects.map((project) => (
            <article className="work-card" key={project.number}>
              <div className="work-image">
                <ProjectPreview type={project.type} />

                <span className="work-status">
                  {project.status}
                </span>

                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-open"
                    aria-label={`View ${project.name}`}
                  >
                    ↗
                  </a>
                )}
              </div>

              <div className="work-card-info">
                <div className="work-card-top">
                  <span>{project.category}</span>
                  <span>{project.number}</span>
                </div>

                <h3>{project.name}</h3>

                <p>{project.description}</p>

                <div className="work-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-bottom">
          <div>
            <span>HAVE A PROJECT IN MIND?</span>
            <h3>
              Your idea could be
              <span> next.</span>
            </h3>
          </div>

          <a href="#contact">
            Let's work together <span>↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}
