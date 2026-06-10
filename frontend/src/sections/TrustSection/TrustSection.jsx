import React from "react";
import "./TrustSection.css";

function TrustSection() {
  return (
    <div className="trust-section">
      <div className="trust-container">
        <div className="trust-header">
          <span className="trust-badge">Why Choose Us</span>
          <h2 className="trust-title">
            Trusted by Millions of
            <br />
            <span className="highlight">Car Buyers & Sellers</span>
          </h2>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-rating">
              <span className="rating-number">4.6</span>
              <div className="rating-stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
            </div>
            <p className="stat-description">
              42K+ Ratings
              <br />
              <span className="stat-sub">from verified customers</span>
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📍</div>
            <div className="stat-number">10,000+</div>
            <p className="stat-label">
              Pin codes across India
              <span className="stat-sub">Trusted by users everywhere</span>
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🔧</div>
            <div className="stat-number">1 Cr+</div>
            <p className="stat-label">
              Inspections completed
              <span className="stat-sub">Rigorous quality checks</span>
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-number">10+</div>
            <p className="stat-label">
              Years of experience
              <span className="stat-sub">Industry leaders since 2014</span>
            </p>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🌆</div>
            <div className="stat-number">200+</div>
            <p className="stat-label">
              Cities covered nationwide
              <span className="stat-sub">Growing presence across India</span>
            </p>
          </div>
        </div>

        <div className="trust-footer">
          <div className="trust-message">
            <div className="quote-icon">"</div>
            <p>
              India's most trusted platform for buying and selling used cars
            </p>
          </div>
          <div className="award-badges">
            <span className="award">🏆 Best Used Car Platform 2024</span>
            <span className="award">⭐ Rated 4.6 on Trustpilot</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrustSection;
