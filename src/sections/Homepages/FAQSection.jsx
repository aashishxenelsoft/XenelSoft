"use client";

import { useState } from "react";
import "./FAQSection.css";

const faqItems = [
  {
    id: "different-from-others",
    question: "How are you different from other development companies?",
    answer:
      "Unlike other development companies, we provide end-to-end services from concept to deployment. Our expertise ensures cost-effective solutions tailored to meet your specific business needs. With a professional team dedicated to innovation, quality, and timely delivery, we transform your ideas into market-ready products.",
  },
  {
    id: "enterprise-timeline",
    question: "What is the expected timeline for an enterprise project?",
    answer:
      "Timelines depend on scope, integrations, and compliance requirements. After discovery, we share a phased roadmap with milestones—typically ranging from a few months for focused builds to longer cycles for complex enterprise platforms. We align schedules with your launch goals and keep you informed at every stage.",
  },
  {
    id: "ip-rights",
    question: "Do I own the intellectual property rights for the app?",
    answer:
      "Yes. Upon full payment and project completion, you own the deliverables created for your engagement, including source code and assets developed specifically for you. We document ownership terms clearly in our agreement so there are no surprises.",
  },
  {
    id: "development-process",
    question: "What does the development process typically involve?",
    answer:
      "Our process covers discovery, UX/UI design, architecture, agile development, QA, deployment, and handover. You get regular demos, transparent backlog management, and a dedicated point of contact so decisions stay fast and aligned with your vision.",
  },
  {
    id: "existing-initiatives",
    question: "Are there any existing initiatives or similar projects within the company?",
    answer:
      "We draw on experience across mobile apps, web platforms, AI, gaming, and enterprise software. Where relevant, we reuse proven patterns and components to accelerate delivery—always customized to your brand, requirements, and security standards.",
  },
  {
    id: "budget-customization",
    question: "Can Xenelsoft accommodate my budget and customize a solution?",
    answer:
      "Absolutely. We scope features in phases so you can prioritize must-haves first and expand later. Flexible engagement models—fixed scope, time-and-materials, or dedicated teams—help match your budget without compromising quality.",
  },
  {
    id: "weekly-hours",
    question: "How many hours does your team dedicate weekly to my project?",
    answer:
      "Hours scale with your plan and sprint commitments. Dedicated teams work on a full-time basis; smaller engagements use agreed weekly capacity. We report utilization and progress so you always know how effort maps to outcomes.",
  },
  {
    id: "progress-updates",
    question: "Will I receive regular progress updates and meetings?",
    answer:
      "Yes. We schedule recurring stand-ups or status calls, share sprint reviews, and provide written updates on milestones, risks, and next steps. You stay in the loop without micromanaging the team.",
  },
  {
    id: "client-references",
    question: "Can you provide references from previous clients?",
    answer:
      "We are happy to share relevant case studies and connect you with references when appropriate and with client consent. Ask your account lead during discovery and we will arrange introductions that match your industry and project type.",
  },
  {
    id: "online-meetings",
    question: "Are online meetings permitted after the project begins?",
    answer:
      "Online meetings are standard throughout the project—kickoff, planning, demos, and retrospectives. We work with global clients across time zones and use collaborative tools so remote collaboration feels seamless.",
  },
  {
    id: "post-launch-support",
    question: "Do you offer post-launch maintenance and technical support?",
    answer:
      "We offer maintenance, monitoring, bug fixes, security patches, and feature enhancements after launch. Support plans can be monthly retainers or on-demand, tailored to your uptime needs and product roadmap.",
  },
];

export default function FAQSection() {
  const [openId, setOpenId] = useState(faqItems[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="faq-section" aria-labelledby="faq-section-heading">
      <div className="faq-container">
        <div className="faq-layout">
          <header className="faq-intro">
            <h2 id="faq-section-heading" className="faq-title">
              <span className="faq-title-light">Frequently Asked</span>{" "}
              <span className="faq-title-accent">Questions</span>
            </h2>
            <p className="faq-subtitle">Your Questions, Answered</p>
            <p className="faq-description">
              Find quick solutions and helpful insights to get all the information you need.
            </p>
          </header>

          <div className="faq-accordion-panel">
            <ul className="faq-list" role="list">
              {faqItems.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <li key={item.id} className={`faq-item${isOpen ? " faq-item--open" : ""}`}>
                    <h3 className="faq-question-heading">
                      <button
                        type="button"
                        id={triggerId}
                        className="faq-question-btn"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                      >
                        <span className="faq-question-text">{item.question}</span>
                        <span className="faq-toggle-icon" aria-hidden>
                          <span className="faq-toggle-symbol faq-toggle-symbol--plus">+</span>
                          <span className="faq-toggle-symbol faq-toggle-symbol--minus">−</span>
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      aria-hidden={!isOpen}
                      className={`faq-answer-wrap${isOpen ? " faq-answer-wrap--open" : ""}`}
                    >
                      <div className="faq-answer-inner">
                        <p className="faq-answer">{item.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
