import React, { useState } from "react";
import "./certifications.css";
import certificationsData from "./certifications.json";

// Each certification has a title, issuer, credential url, and optional badge.
function Certifications() {
  const [hintOpacity, setHintOpacity] = useState(1);

  const handleScroll = (event) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget;
    const scrollableHeight = scrollHeight - clientHeight;
    const remaining = scrollableHeight - Math.max(0, scrollTop);
    setHintOpacity(
      remaining <= 1 ? 0 : Math.min(1, Math.max(0.2, remaining / scrollableHeight))
    );
  };

  return (
    <div id="certifications" className="container certifications">
      <h2>/ certifications</h2>
      <div className="block">
        {certificationsData.length === 0 ? (
          <p>Certifications coming soon.</p>
        ) : (
          <div className="certifications-scroll">
            <ul
              className="certifications-list"
              onScroll={handleScroll}
              tabIndex={certificationsData.length > 5 ? 0 : undefined}
              aria-label="Certifications"
            >
              {certificationsData.map((certification) => (
                <li key={certification.url}>
                  {certification.badge && (
                    <img
                      className={`certification-badge${certification.need_bagde_background === true ? " certification-badge-background" : ""}`}
                      src={certification.badge}
                      alt={`${certification.title} badge`}
                      width="80"
                      height="80"
                      loading="lazy"
                    />
                  )}
                  <div className="certification-details">
                    <h3>
                      <a href={certification.url} target="_blank" rel="noopener noreferrer">
                        {certification.title}
                      </a>
                    </h3>
                    <p>{certification.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
            {certificationsData.length > 5 && (
              <p
                className="certifications-scroll-hint"
                style={{ opacity: hintOpacity }}
                aria-hidden={hintOpacity === 0}
              >
                Scroll for more <span aria-hidden="true">↓</span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Certifications;
