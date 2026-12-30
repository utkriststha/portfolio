import React from "react";
import { useState } from "react";
import "./experience.css";
import experienceData from "./experience.json";

function Experience() {
  const defaultIndex = experienceData.findIndex(role => role.current);
  const [activeIndex, setActiveIndex] = useState(
    defaultIndex !== -1 ? defaultIndex : 0
  );
  const [fade, setFade] = useState(true);

  const activeRole = experienceData[activeIndex];

  const handleChange = (index) => {
    if (index === activeIndex) return;
    setFade(false);
    setTimeout(() => {
      setActiveIndex(index);
      setFade(true);
    }, 200);
  };

  return (
    <div id="experience" className="container experience">
      <h2>/ experience</h2>
      <div className="block">
        <div className="experience-toolbar">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span>Work Experience</span>
        </div>
        <section className="experience-section">
          <div className="experience-nav" role="group" aria-label="Select company">
            {experienceData.map((role, index) => (
              <button
                key={role.company}
                className={`nav-item ${index === activeIndex ? "active" : ""}`}
                aria-pressed={index === activeIndex}
                onClick={() => handleChange(index)}
              >
                {role.company}
                {role.current && <span className="current-dot" aria-label="Current role">📍</span>}
              </button>
            ))}
          </div>

          <div className={`experience-content ${fade ? "fade-in" : "fade-out"}`}>
            <h3 className="job-title">
              {activeRole.title}
              <a href={activeRole.companyWebsite} className="company" target="_blank" rel="noreferrer">@ {activeRole.company}</a>
            </h3>

            <h5 className="job-duration">
              {activeRole.startDate} – {activeRole.endDate}
            </h5>

            <ul className="job-details">
              {activeRole.details.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Experience;
