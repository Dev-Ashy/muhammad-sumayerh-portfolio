"use client";

import { useState, type FormEvent } from "react";

interface ContactCardProps {
  heading: string;
  intro: string;
}

export function ContactCard({ heading, intro }: ContactCardProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setProject("");
  };

  return (
    <div className="contact-spread">
      <div className="contact-lead">
        <span className="section-index">04 / Commissions</span>
        <h2 id="contact-title">{heading}</h2>
        <p className="contact-intro">{intro}</p>
        <div className="contact-details">
          <div>
            <span className="detail-label">Representation</span>
            <span className="detail-value">Direct Studio Inquiries</span>
          </div>
          <div>
            <span className="detail-label">Availability</span>
            <span className="detail-value">Q1 / Q2 Commissions Open</span>
          </div>
        </div>
      </div>

      <div className="contact-sheet">
        {!submitted ? (
          <form className="stationery-form" onSubmit={handleSubmit}>
            <div className="stationery-row">
              <label className="stationery-field">
                <span>Name</span>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>
              <label className="stationery-field">
                <span>Email</span>
                <input
                  type="email"
                  required
                  placeholder="name@studio.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>
            </div>
            <label className="stationery-field">
              <span>Project Brief</span>
              <textarea
                rows={4}
                required
                placeholder="Share shoot dates, location, or creative direction..."
                value={project}
                onChange={(e) => setProject(e.target.value)}
              />
            </label>
            <div className="stationery-submit">
              <button type="submit" className="editorial-btn">
                Send Inquiry →
              </button>
            </div>
          </form>
        ) : (
          <div className="stationery-confirmed" role="status" aria-live="polite">
            <span className="section-index">Received</span>
            <p>
              Thank you{name ? `, ${name}` : ""}. Your inquiry has been noted — connect a
              studio email or form endpoint before launch to route submissions directly.
            </p>
            <button type="button" className="editorial-link" onClick={resetForm}>
              Compose another note →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
