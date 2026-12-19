"use client";

import { useState, type FormEvent } from "react";
import { CloseFrameIcon, DirectionArrowIcon } from "@/components/cinema-icons";

interface ContactCardProps {
  headingLine1: string;
  headingLine2: string;
  headingAccent: string;
  intro: string;
}

export function ContactCard({
  headingLine1,
  headingLine2,
  headingAccent,
  intro,
}: ContactCardProps) {
  const [isOpen, setIsOpen] = useState(false);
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
    setIsOpen(false);
  };

  return (
    <div className="contact-inner glass-panel glass-panel--strong glass-specular">
      <h2 id="contact-title">
        {headingLine1}
        <br />
        {headingLine2} <em>{headingAccent}</em>
      </h2>
      <p className="contact-intro">{intro}</p>

      {!isOpen && !submitted && (
        <div className="contact-actions">
          <button
            type="button"
            className="button button--primary glass-specular magnetic-target"
            onClick={() => setIsOpen(true)}
          >
            Start a conversation <DirectionArrowIcon size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      {isOpen && !submitted && (
        <form
          className="contact-form"
          onSubmit={handleSubmit}
          data-cursor-native="true"
        >
          <div className="contact-form-row">
            <label className="contact-field">
              <span>Your name</span>
              <input
                type="text"
                required
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label className="contact-field">
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="alex@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <label className="contact-field">
            <span>Tell me about the project</span>
            <textarea
              rows={3}
              required
              placeholder="Editorial shoot, short film, campaign date, or mood..."
              value={project}
              onChange={(e) => setProject(e.target.value)}
            />
          </label>
          <div className="contact-form-actions">
            <button type="submit" className="button button--primary">
              Send inquiry <DirectionArrowIcon size={15} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="button button--quiet"
              onClick={() => setIsOpen(false)}
            >
              <CloseFrameIcon size={14} aria-hidden="true" />
              Cancel
            </button>
          </div>
        </form>
      )}

      {submitted && (
        <div className="contact-confirmation" role="status" aria-live="polite">
          <p>
            Thank you{name ? `, ${name}` : ""}. Your note has been captured — connect
            a form endpoint or studio email before launch to receive messages directly.
          </p>
          <button
            type="button"
            className="button button--quiet"
            onClick={resetForm}
          >
            Send another note
          </button>
        </div>
      )}
    </div>
  );
}
