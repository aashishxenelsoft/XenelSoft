"use client";

import { useRef, useState } from "react";
import { getJobDetail } from "@/src/data/jobDetails";
import "./CareerDetailSection.css";

const countryCodes = [
  { value: "+91", label: "+91" },
  { value: "+1", label: "+1" },
  { value: "+44", label: "+44" },
  { value: "+65", label: "+65" },
];

function JobDescriptionCard({ detail }) {
  return (
    <div className="career-detail-description-card">
        <h2 className="career-detail-description-heading">Job Description:</h2>

        <h3 className="career-detail-subheading">About the Role</h3>
        <p className="career-detail-paragraph">{detail.aboutRole}</p>

        <h3 className="career-detail-subheading">Key Responsibilities:</h3>
        <ul className="career-detail-list">
          {detail.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="career-detail-subheading">Required Skills &amp; Qualifications</h3>
        <ul className="career-detail-list">
          {detail.requiredSkills.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="career-detail-subheading">Preferred Skills</h3>
        <ul className="career-detail-list">
          {detail.preferredSkills.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="career-detail-subheading">Perks &amp; Benefits</h3>
        <ul className="career-detail-list">
          {detail.perksBenefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
    </div>
  );
}

export default function CareerDetailSection({ job }) {
  const detail = getJobDetail(job);
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("No file chosen");
  const [submitState, setSubmitState] = useState({ status: "idle", message: "" });
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    mobileCode: "+91",
    mobile: "",
    position: job.title,
  });

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setFileName(file ? file.name : "No file chosen");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitState({ status: "idle", message: "" });

    const { fullName, email, mobile, position } = formData;
    const resumeFile = fileInputRef.current?.files?.[0];

    if (!fullName.trim() || !email.trim() || !mobile.trim() || !position.trim()) {
      setSubmitState({ status: "error", message: "Please fill in all required fields." });
      return;
    }

    if (!resumeFile) {
      setSubmitState({ status: "error", message: "Please choose a file to upload." });
      return;
    }

    setSubmitState({ status: "loading", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          mobileCode: formData.mobileCode,
          mobile: mobile.trim(),
          service: `Career Application — ${position.trim()}`,
          country: resumeFile.name,
          countryCode: formData.mobileCode,
          budget: "",
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setSubmitState({
          status: "error",
          message: result.error ?? "Something went wrong. Please try again.",
        });
        return;
      }

      setSubmitState({
        status: "success",
        message: result.message ?? "Application submitted successfully.",
      });
      setFormData({
        fullName: "",
        email: "",
        mobileCode: "+91",
        mobile: "",
        position: job.title,
      });
      setFileName("No file chosen");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please check your connection and try again.",
      });
    }
  };

  return (
    <section className="career-detail-section" aria-labelledby="career-detail-title">
      <div className="career-detail-section-inner">
        <div className="career-detail-layout">
          <div className="career-detail-main">
            <header className="career-detail-header">
              <h1 id="career-detail-title" className="career-detail-title">
                {job.title}
              </h1>
              <ul className="career-detail-meta" role="list">
                <li>Location: {job.location}</li>
                <li>Salary: {job.salary}</li>
                <li>Experience: {job.experience}</li>
              </ul>
            </header>

            <JobDescriptionCard detail={detail} />
          </div>

          <aside className="career-detail-sidebar" aria-label="Apply for this position">
            <div className="career-detail-apply-card">
              <h2 className="career-detail-apply-title">Apply Here</h2>

              <form className="career-detail-apply-form" onSubmit={handleSubmit} noValidate>
                <div className="career-detail-field">
                  <label className="career-detail-label" htmlFor="career-full-name">
                    Full Name<span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-full-name"
                    className="career-detail-input"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange("fullName")}
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="career-detail-field">
                  <label className="career-detail-label" htmlFor="career-email">
                    Email ID<span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-email"
                    className="career-detail-input"
                    type="email"
                    name="email"
                    placeholder="example@yopmail.com"
                    value={formData.email}
                    onChange={handleChange("email")}
                    autoComplete="email"
                    required
                  />
                </div>

                <div className="career-detail-field">
                  <label className="career-detail-label" htmlFor="career-mobile">
                    Mobile<span aria-hidden="true">*</span>
                  </label>
                  <div className="career-detail-split-input">
                    <select
                      id="career-mobile-code"
                      className="career-detail-select career-detail-select-code"
                      name="mobileCode"
                      value={formData.mobileCode}
                      onChange={handleChange("mobileCode")}
                      aria-label="Mobile country code"
                    >
                      {countryCodes.map((code) => (
                        <option key={code.value} value={code.value}>
                          {code.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="career-mobile"
                      className="career-detail-input career-detail-input-grow"
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange("mobile")}
                      autoComplete="tel-national"
                      required
                    />
                  </div>
                </div>

                <div className="career-detail-field">
                  <label className="career-detail-label" htmlFor="career-position">
                    Position<span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="career-position"
                    className="career-detail-input"
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange("position")}
                    readOnly
                  />
                </div>

                <div className="career-detail-field">
                  <span className="career-detail-label" id="career-file-label">
                    Choose File<span aria-hidden="true">*</span>
                  </span>
                  <div className="career-detail-file-row">
                    <input
                      ref={fileInputRef}
                      id="career-resume"
                      className="career-detail-file-input"
                      type="file"
                      name="resume"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      aria-labelledby="career-file-label"
                      required
                    />
                    <label htmlFor="career-resume" className="career-detail-file-btn">
                      Choose File
                    </label>
                    <span className="career-detail-file-name">{fileName}</span>
                  </div>
                </div>

                {submitState.message ? (
                  <p
                    className={`career-detail-form-message career-detail-form-message--${submitState.status}`}
                    role={submitState.status === "error" ? "alert" : "status"}
                  >
                    {submitState.message}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="career-detail-submit"
                  disabled={submitState.status === "loading"}
                >
                  {submitState.status === "loading" ? "Submitting…" : "Apply"}
                  <span className="career-detail-submit-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </form>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
