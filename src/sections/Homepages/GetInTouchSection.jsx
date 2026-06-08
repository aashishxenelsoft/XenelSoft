"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import GoogleRecaptcha from "@/src/components/GoogleRecaptcha";
import "./GetInTouchSection.css";
import getInTouchPanel from "@/src/assets/homepage/get_in_touch.png";
import getInTouchBackground from "@/src/assets/homepage/get_in_touch_background.png";

const serviceOptions = [
  "App Development",
  "Artificial Intelligence",
  "Websites",
  "Product Development",
  "Software Development",
  "Game Development",
  "Digital Marketing",
  "Staffing",
  "Blockchain",
  "IT Outsourcing",
  "Testing",
  "Consultancy",
];

const countryCodes = [
  { value: "+91", label: "+91" },
  { value: "+1", label: "+1" },
  { value: "+44", label: "+44" },
  { value: "+65", label: "+65" },
];

export default function GetInTouchSection() {
  const recaptchaRef = useRef(null);
  const [recaptchaToken, setRecaptchaToken] = useState(null);
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileCode: "+91",
    mobile: "",
    budget: "",
    service: "App Development",
    countryCode: "+91",
    country: "",
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleRecaptchaChange = (token) => {
    setRecaptchaToken(token);
    if (submitState.status === "error" && submitState.message.includes("reCAPTCHA")) {
      setSubmitState({ status: "idle", message: "" });
    }
  };

  const handleRecaptchaExpired = () => {
    setRecaptchaToken(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState({ status: "idle", message: "" });

    if (!recaptchaToken) {
      setSubmitState({
        status: "error",
        message: "Please complete the reCAPTCHA verification.",
      });
      return;
    }

    setSubmitState({ status: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: result.error ?? "Something went wrong. Please try again.",
        });
        recaptchaRef.current?.reset();
        setRecaptchaToken(null);
        return;
      }

      setSubmitState({
        status: "success",
        message: result.message ?? "Thank you! We will get back to you soon.",
      });
      setFormData({
        fullName: "",
        email: "",
        mobileCode: "+91",
        mobile: "",
        budget: "",
        service: "App Development",
        countryCode: "+91",
        country: "",
      });
      recaptchaRef.current?.reset();
      setRecaptchaToken(null);
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
      recaptchaRef.current?.reset();
      setRecaptchaToken(null);
    }
  };

  return (
    <section
      className="get-in-touch-section"
      aria-labelledby="get-in-touch-heading"
      style={{
        backgroundImage: `url(${getInTouchBackground.src})`,
      }}
    >
      <div className="get-in-touch-container">
        <div className="get-in-touch-card">
          <div className="get-in-touch-panel">
            <Image
              src={getInTouchPanel}
              alt="Get In Touch — We are looking forward to hearing from you soon."
              className="get-in-touch-panel-image"
              priority={false}
            />
          </div>

          <form className="get-in-touch-form" onSubmit={handleSubmit} noValidate>
            <h2 id="get-in-touch-heading" className="visually-hidden">
              Get In Touch
            </h2>

            <div className="get-in-touch-fields">
              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-full-name">
                  Full Name
                </label>
                <input
                  id="git-full-name"
                  className="get-in-touch-input"
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange("fullName")}
                  autoComplete="name"
                />
              </div>

              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-email">
                  Email ID
                </label>
                <input
                  id="git-email"
                  className="get-in-touch-input"
                  type="email"
                  name="email"
                  placeholder="example@yopmail.com"
                  value={formData.email}
                  onChange={handleChange("email")}
                  autoComplete="email"
                />
              </div>

              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-mobile">
                  Mobile
                </label>
                <div className="get-in-touch-split-input">
                  <select
                    id="git-mobile-code"
                    className="get-in-touch-select get-in-touch-select-code"
                    name="mobileCode"
                    value={formData.mobileCode}
                    onChange={handleChange("mobileCode")}
                    aria-label="Mobile country code"
                  >
                    {countryCodes.map((code) => (
                      <option key={`mobile-${code.value}`} value={code.value}>
                        {code.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="git-mobile"
                    className="get-in-touch-input get-in-touch-input-split"
                    type="tel"
                    name="mobile"
                    placeholder="XXX - XXX - XXXX"
                    value={formData.mobile}
                    onChange={handleChange("mobile")}
                    autoComplete="tel-national"
                  />
                </div>
              </div>

              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-budget">
                  Budget
                </label>
                <div className="get-in-touch-split-input get-in-touch-budget-wrap">
                  <input
                    id="git-budget"
                    className="get-in-touch-input get-in-touch-input-split"
                    type="text"
                    inputMode="decimal"
                    name="budget"
                    placeholder="0.00"
                    value={formData.budget}
                    onChange={handleChange("budget")}
                  />
                  <span className="get-in-touch-currency">INR</span>
                </div>
              </div>

              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-service">
                  Services
                </label>
                <select
                  id="git-service"
                  className="get-in-touch-select get-in-touch-select-full"
                  name="service"
                  value={formData.service}
                  onChange={handleChange("service")}
                >
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              <div className="get-in-touch-field">
                <label className="get-in-touch-label" htmlFor="git-country">
                  Country
                </label>
                <div className="get-in-touch-split-input">
                  <select
                    id="git-country-code"
                    className="get-in-touch-select get-in-touch-select-code"
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange("countryCode")}
                    aria-label="Country code"
                  >
                    {countryCodes.map((code) => (
                      <option key={`country-${code.value}`} value={code.value}>
                        {code.label}
                      </option>
                    ))}
                  </select>
                  <input
                    id="git-country"
                    className="get-in-touch-input get-in-touch-input-split"
                    type="text"
                    name="country"
                    placeholder="XXX - XXX - XXXX"
                    value={formData.country}
                    onChange={handleChange("country")}
                  />
                </div>
              </div>
            </div>

            <div className="get-in-touch-footer">
              <div className="get-in-touch-recaptcha">
                <GoogleRecaptcha
                  recaptchaRef={recaptchaRef}
                  onChange={handleRecaptchaChange}
                  onExpired={handleRecaptchaExpired}
                />
              </div>

              <div className="get-in-touch-submit-wrap">
                {submitState.message ? (
                  <p
                    className={`get-in-touch-form-message get-in-touch-form-message--${submitState.status}`}
                    role={submitState.status === "error" ? "alert" : "status"}
                  >
                    {submitState.message}
                  </p>
                ) : null}
                <button
                  type="submit"
                  className="get-in-touch-submit"
                  disabled={submitState.status === "loading"}
                >
                  {submitState.status === "loading" ? "Submitting…" : "Submit"}
                  <span className="get-in-touch-submit-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
