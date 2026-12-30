import React from "react";
import "./certifications.css";
import certificationsData from "./certifications.json";

function Certifications() {
  return (
    <div id="certifications" className="container certifications">
      <h2>/ certifications</h2>
      {certificationsData.length === 0 ? (
        <p className="block certifications-empty">Certifications coming soon.</p>
      ) : (
        <ul className="certifications-cards" aria-label="Certifications" tabIndex={0}>
          {certificationsData.map((certification) => (
            <li key={certification.url}>
              <a
                className="certification-card"
                href={certification.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="certification-badge-slot">
                  {certification.badge ? (
                    <img
                      className={`certification-badge${certification.need_bagde_background === true ? " certification-badge-background" : ""}`}
                      src={certification.badge}
                      alt=""
                      width="56"
                      height="56"
                      loading="lazy"
                    />
                  ) : (
                    <span className="certification-badge-placeholder" aria-hidden="true">✦</span>
                  )}
                </div>
                <h3>{certification.title}</h3>
                <p className="certification-issuer">{certification.issuer}</p>
                <span className="certification-link">
                  View credential <span aria-hidden="true">↗</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Certifications;
