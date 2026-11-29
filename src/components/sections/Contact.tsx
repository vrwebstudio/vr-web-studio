
"use client";

import { FormEvent, useState } from "react";
import "./Contact.css";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    website: "", // Honeypot spam field
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setForm({
        name: "",
        email: "",
        message: "",
        website: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        {/* Left side */}
        <div className="contact-info">
          <div className="contact-eyebrow">
            <span />
            LET'S CONNECT
          </div>

          <h2>
            Have an idea?
            <br />
            Let's make it
            <br />
            <span>happen.</span>
          </h2>

          <p className="contact-description">
            Have a project in mind or looking to build
            something meaningful for your business?
            We'd love to hear about it.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-detail-label">
                THE STUDIO
              </span>
              <strong>VR Web Studio</strong>
            </div>

            <div className="contact-detail">
              <span className="contact-detail-label">
                OUR APPROACH
              </span>
              <strong>Ideas into digital experiences.</strong>
            </div>
          </div>

          <div className="contact-decoration">
            <span>vr.</span>
            <div />
          </div>
        </div>

        {/* Right side form */}
        <div className="contact-form-wrapper">
          <div className="contact-form-heading">
            <span>START A CONVERSATION</span>
            <h3>Tell us about your project.</h3>
            <p>
              Fill in the details below and we'll get back
              to you as soon as possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">

            {/* Honeypot: hidden from normal visitors */}
            <div className="contact-honeypot" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) =>
                  setForm({ ...form, website: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                autoComplete="name"
                required
                minLength={2}
                maxLength={80}
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="john@example.com"
                autoComplete="email"
                required
                maxLength={254}
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                placeholder="Tell us a little about your project..."
                rows={5}
                required
                minLength={10}
                maxLength={5000}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
              />
            </div>

            {status === "success" && (
              <div className="form-feedback success-message" role="status">
                <span>✓</span>
                Your message has been sent successfully!
              </div>
            )}

            {status === "error" && (
              <div className="form-feedback error-message" role="alert">
                Something went wrong. Please try again later.
              </div>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "loading"}
            >
              {status === "loading" ? (
                <>
                  Sending Message...
                  <span className="submit-spinner" />
                </>
              ) : (
                <>
                  Send Message
                  <span>↗</span>
                </>
              )}
            </button>

            <p className="form-privacy">
              Your information will only be used to respond
              to your inquiry.
            </p>
          </form>
        </div>

      </div>
    </section>
  );
}
