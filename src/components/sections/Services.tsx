
import "./Services.css";

const services = [
  {
    number: "01",
    icon: "↗",
    title: "Business Websites",
    description:
      "Build a professional online presence that reflects your brand, establishes trust and helps your business attract more customers.",
    tags: ["Business Websites", "Company Profiles"],
    featured: true,
  },
  {
    number: "02",
    icon: "✳",
    title: "Landing Pages",
    description:
      "High-impact landing pages designed to communicate your message clearly, capture attention and turn visitors into potential customers.",
    tags: ["Product Pages", "Lead Generation"],
  },
  {
    number: "03",
    icon: "▤",
    title: "E-Commerce Websites",
    description:
      "Bring your products online with beautifully designed shopping experiences that make browsing and purchasing simple.",
    tags: ["Online Stores", "Product Catalogs"],
  },
  {
    number: "04",
    icon: "⌘",
    title: "Website Redesign",
    description:
      "Give your existing website a fresh start with modern visuals, improved usability and a more polished digital experience.",
    tags: ["UI Improvements", "Responsive Design"],
  },
];

export default function Services() {
  return (
    <section className="services-section" id="services">
      <div className="services-container">

        {/* Header */}
        <div className="services-header">
          <div className="services-heading">
            <div className="services-eyebrow">
              <span />
              WHAT WE DO
            </div>

            <h2>
              Digital solutions
              <br />
              built for <span>your growth.</span>
            </h2>
          </div>

          <div className="services-intro">
            <p>
              From your first website to your next big idea,
              we create digital experiences that help businesses
              move forward.
            </p>

            <a href="#contact" className="services-header-link">
              Discuss your project <span>↗</span>
            </a>
          </div>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service) => (
            <article
              className={`service-card ${
                service.featured ? "service-card-featured" : ""
              }`}
              key={service.number}
            >
              <div className="service-card-top">
                <span className="service-number">
                  {service.number}
                </span>

                <span className="service-icon">
                  {service.icon}
                </span>
              </div>

              <div className="service-card-content">
                <h3>{service.title}</h3>

                <p>{service.description}</p>
              </div>

              <div className="service-card-bottom">
                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <a
                  href="#contact"
                  aria-label={`Discuss ${service.title}`}
                  className="service-arrow"
                >
                  ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* <div className="services-bottom">
          <div className="services-bottom-content">
            <span className="services-bottom-label">
              HAVE SOMETHING ELSE IN MIND?
            </span>

            <h3>
              Let's build something
              <span> unique.</span>
            </h3>
          </div>

          <a href="#contact" className="services-cta">
            Tell us about your idea
            <span>↗</span>
          </a>
        </div> */}

      </div>
    </section>
  );
}
