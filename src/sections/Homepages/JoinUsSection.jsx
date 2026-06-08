"use client";

import { useState } from "react";
import "./JoinUsSection.css";
import joinUsBackground from "@/src/assets/homepage/join_us.png";
import joinUsIcon from "@/src/assets/homepage/join_us_icon.png";

export default function JoinUsSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus({ type: "idle", message: "" });

    const trimmed = email.trim();
    if (!trimmed) {
      setStatus({ type: "error", message: "Please enter your email address." });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setStatus({ type: "success", message: "Thank you for subscribing!" });
    setEmail("");
  };

  return (
    <section
      className="join-us-section"
      aria-labelledby="join-us-heading"
      style={{ backgroundImage: `url(${joinUsBackground.src})` }}
    >
      <div className="join-us-container">
        <h2 id="join-us-heading" className="join-us-title">
          <span className="join-us-title-soft">Be the First to Know –</span>{" "}
          <span className="join-us-title-strong">Join Us</span>
        </h2>
        <p className="join-us-subtitle">
          Join a community that values knowledge and growth— subscribe today.
        </p>

        <form className="join-us-form" onSubmit={handleSubmit} noValidate>
          <div className="join-us-input-wrap">
            <label htmlFor="join-us-email" className="visually-hidden">
              Email address
            </label>
            <input
              id="join-us-email"
              className="join-us-input"
              type="email"
              name="email"
              placeholder="Enter Your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <div className="join-us-submit-slot">
              <button type="submit" className="join-us-submit" aria-label="Subscribe">
                <img
                  src={joinUsIcon.src}
                  alt=""
                  className="join-us-submit-icon"
                  draggable={false}
                  aria-hidden
                />
              </button>
            </div>
          </div>
          {status.message ? (
            <p
              className={`join-us-form-message join-us-form-message--${status.type}`}
              role={status.type === "error" ? "alert" : "status"}
            >
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
