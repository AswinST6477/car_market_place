import React, { useState } from "react";
import "./CarDetailsPage.css";
import Header from "../../components/Header/Header";

function CarDetailsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedImage, setSelectedImage] = useState(0);

  const carImages = [
    "https://stimg.cardekho.com/images/carexteriorimages/630x420/BMW/M5/11821/1762779160108/front-left-side-47.jpg?impolicy=resize&imwidth=480",
    "https://content.carlelo.com/media/models/551/colour_options/m5-isle-of-man-green-metallic-1.webp",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTy-YWX0vyfs8rPLZxouhOH2o6m6dELPgsyiljTQ6heGw&s=10",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFSBOqsYg1NqR2hs39xUwXWsbMHZVjzyA2gfrLV-5oLVnS-FDZZQiSPSs&s=10",
  ];

  const fullFeatures = [
    "Dual 10.25-inch Screens",
    "Sony 3D Sound System",
    "Panoramic Sunroof",
    "Wireless Phone Charger",
    "Smart Door Handles",
    "Ambient Lighting",
    "Electronic Parking Brake",
    "Drive Modes (Zip/Zoom/Custom)",
    "Front Parking Sensors",
    "360 Degree Camera",
    "Rear Entertainment System",
    "Air Purifier",
  ];

  return (
    <>
      <Header />
      <div className="details-page">
        <div className="details-container">
          <div className="breadcrumb-trail">
            <span>🏠 Home</span>
            <span>›</span>
            <span>SUVs</span>
            <span>›</span>
            <span>Mahindra</span>
            <span>›</span>
            <span className="current-page">XUV700 AX7 Luxury</span>
          </div>

          <div className="car-detail-layout">
            <div className="image-viewer">
              <div className="main-image-container">
                <img src={carImages[selectedImage]} alt="Car View" />
                <div className="offer-flag">⚡ Hot Deal</div>
                <div className="image-counter">
                  {selectedImage + 1} / {carImages.length}
                </div>
              </div>
              <div className="image-carousel">
                {carImages.map((img, idx) => (
                  <div
                    key={idx}
                    className={`carousel-thumb ${
                      selectedImage === idx ? "thumb-active" : ""
                    }`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={img} alt={`Thumb ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="car-info-panel">
              <div className="certified-tag">
                ✓ RTO Certified | No Accident History
              </div>
              <h1 className="car-main-title">
                Mahindra XUV700 AX7 Luxury Pack
              </h1>
              <div className="rating-reviews">
                <div className="rating-box">
                  <span className="rating-score">4.7</span>
                  <span className="rating-stars">★★★★☆</span>
                </div>
                <span className="review-text">1,284 Customer Reviews</span>
                <span className="km-driven">📍 18,450 km driven</span>
              </div>

              <div className="price-container">
                <div className="original-price">
                  <span className="price-old">₹24.99 Lakh</span>
                  <span className="discount-badge">Save ₹1.5 Lakh</span>
                </div>
                <div className="final-price">
                  <span className="price-label">Offer Price</span>
                  <span className="price-number">₹23.49 Lakh</span>
                </div>
                <div className="emi-details">
                  <span>
                    EMI starts from <strong>₹34,999/month</strong>
                  </span>
                  <a href="#" className="emi-calc">
                    Check Eligibility →
                  </a>
                </div>
              </div>

              <div className="key-info-grid">
                <div className="info-tile">
                  <span className="tile-icon">📅</span>
                  <div>
                    <div className="tile-label">Registration Year</div>
                    <div className="tile-value">2023</div>
                  </div>
                </div>
                <div className="info-tile">
                  <span className="tile-icon">⛽</span>
                  <div>
                    <div className="tile-label">Fuel Type</div>
                    <div className="tile-value">Diesel</div>
                  </div>
                </div>
                <div className="info-tile">
                  <span className="tile-icon">⚙️</span>
                  <div>
                    <div className="tile-label">Transmission</div>
                    <div className="tile-value">Automatic</div>
                  </div>
                </div>
                <div className="info-tile">
                  <span className="tile-icon">🎨</span>
                  <div>
                    <div className="tile-label">Color</div>
                    <div className="tile-value">Everest White</div>
                  </div>
                </div>
                <div className="info-tile">
                  <span className="tile-icon">👥</span>
                  <div>
                    <div className="tile-label">Seats</div>
                    <div className="tile-value">7 Seater</div>
                  </div>
                </div>
                <div className="info-tile">
                  <span className="tile-icon">🔧</span>
                  <div>
                    <div className="tile-label">Ownership</div>
                    <div className="tile-value">1st Owner</div>
                  </div>
                </div>
              </div>

              <div className="action-buttons-row">
                <button className="btn-primary-red">📞 Contact Dealer</button>
                <button className="btn-secondary-dark">
                  🚗 Schedule Test Drive
                </button>
                <button className="btn-icon-only">❤️</button>
              </div>
            </div>
          </div>

          <div className="detail-tabs-section">
            <div className="tabs-menu">
              <button
                className={`tab-menu-btn ${
                  activeTab === "overview" ? "menu-active" : ""
                }`}
                onClick={() => setActiveTab("overview")}
              >
                📋 Full Overview
              </button>
              <button
                className={`tab-menu-btn ${
                  activeTab === "features" ? "menu-active" : ""
                }`}
                onClick={() => setActiveTab("features")}
              >
                ✨ Features
              </button>
              <button
                className={`tab-menu-btn ${
                  activeTab === "service" ? "menu-active" : ""
                }`}
                onClick={() => setActiveTab("service")}
              >
                🔧 Service Record
              </button>
              <button
                className={`tab-menu-btn ${
                  activeTab === "seller" ? "menu-active" : ""
                }`}
                onClick={() => setActiveTab("seller")}
              >
                🏢 Seller Details
              </button>
              <button
                className={`tab-menu-btn ${
                  activeTab === "finance" ? "menu-active" : ""
                }`}
                onClick={() => setActiveTab("finance")}
              >
                💰 Finance Options
              </button>
            </div>

            <div className="tab-panel-container">
              {activeTab === "overview" && (
                <div className="overview-content">
                  <h3>Vehicle Description</h3>
                  <p>
                    The Mahindra XUV700 AX7 Luxury Pack is a premium 7-seater
                    SUV that combines stunning design with powerful performance.
                    This 2023 model comes with the mighty 2.2L mHawk Diesel
                    engine producing 185 bhp and 450 Nm of torque.
                  </p>
                  <p>
                    The Luxury Pack adds features like dual 10.25-inch screens,
                    Sony 3D sound system, panoramic sunroof, and leatherette
                    seats. The car has been driven only 18,450 km and is in
                    pristine condition with full service records.
                  </p>
                  <div className="feature-highlights">
                    <div className="highlight-chip">
                      ✔ 150-Point Inspection Done
                    </div>
                    <div className="highlight-chip">
                      ✔ 1 Year Warranty Included
                    </div>
                    <div className="highlight-chip">✔ Free Home Delivery</div>
                    <div className="highlight-chip">✔ 7-Day Return Policy</div>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div className="features-content">
                  <h3>Key Highlights & Features</h3>
                  <div className="features-two-column">
                    {fullFeatures.map((feature, idx) => (
                      <div key={idx} className="feature-check">
                        ✓ {feature}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "service" && (
                <div className="service-content">
                  <h3>Complete Service History</h3>
                  <div className="service-timeline">
                    <div className="service-entry">
                      <div className="service-km">18,000 km</div>
                      <div className="service-desc">
                        <strong>5th Service</strong>
                        <span>
                          Oil change, filter replacement, brake inspection
                        </span>
                        <span className="service-date">
                          Mahindra Service Center - Oct 2024
                        </span>
                      </div>
                    </div>
                    <div className="service-entry">
                      <div className="service-km">14,000 km</div>
                      <div className="service-desc">
                        <strong>4th Service</strong>
                        <span>
                          General checkup, wheel alignment & balancing
                        </span>
                        <span className="service-date">
                          Mahindra Service Center - Jun 2024
                        </span>
                      </div>
                    </div>
                    <div className="service-entry">
                      <div className="service-km">9,500 km</div>
                      <div className="service-desc">
                        <strong>3rd Service</strong>
                        <span>Regular maintenance & software update</span>
                        <span className="service-date">
                          Mahindra Service Center - Feb 2024
                        </span>
                      </div>
                    </div>
                    <div className="service-entry">
                      <div className="service-km">4,200 km</div>
                      <div className="service-desc">
                        <strong>2nd Service</strong>
                        <span>Oil change & periodic checkup</span>
                        <span className="service-date">
                          Mahindra Service Center - Sep 2023
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "seller" && (
                <div className="seller-content">
                  <div className="seller-profile-card">
                    <div className="seller-avatar-large">🏬</div>
                    <div className="seller-details">
                      <h3>City Cars - Premier Used Car Dealer</h3>
                      <p className="seller-location">
                        📍 Andheri East, Mumbai - 400093
                      </p>
                      <p className="seller-since">
                        📅 Since 2012 | 5,000+ Cars Sold
                      </p>
                      <p className="seller-rating">⭐ 4.8 ★ (2,150+ Ratings)</p>
                      <div className="seller-contact">
                        <button className="call-btn">
                          📞 Call Now: +91 98765 43210
                        </button>
                        <button className="chat-btn">
                          💬 Chat on WhatsApp
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="seller-trust-badges">
                    <span>🏆 India's Top Rated Dealer 2024</span>
                    <span>✅ 100% Verified Listings</span>
                    <span>🚚 Free Delivery Across Mumbai</span>
                  </div>
                </div>
              )}

              {activeTab === "finance" && (
                <div className="finance-content">
                  <h3>Easy Finance Options Available</h3>
                  <div className="finance-options">
                    <div className="finance-card">
                      <span className="finance-icon">🏦</span>
                      <div>
                        <strong>HDFC Bank</strong>
                        <p>Interest rates starting from 8.5%</p>
                        <span className="finance-tenure">
                          Tenure: Up to 7 years
                        </span>
                      </div>
                    </div>
                    <div className="finance-card">
                      <span className="finance-icon">🏛️</span>
                      <div>
                        <strong>ICICI Bank</strong>
                        <p>Instant approval with CIBIL score 750+</p>
                        <span className="finance-tenure">
                          Tenure: Up to 7 years
                        </span>
                      </div>
                    </div>
                    <div className="finance-card">
                      <span className="finance-icon">💰</span>
                      <div>
                        <strong>Bajaj Finance</strong>
                        <p>Zero down payment options available</p>
                        <span className="finance-tenure">
                          Tenure: Up to 5 years
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="finance-calc-note">
                    📊 Use our EMI calculator to check your monthly payments
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="similar-listings">
            <h2>Similar Cars You Might Like</h2>
            <div className="similar-cars-grid">
              <div className="similar-car-item">
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Similar Car"
                />
                <div className="similar-car-info">
                  <h4>Tata Safari XZA+</h4>
                  <p>2023 | 22,000 km | Diesel</p>
                  <div className="similar-price">₹21.99 Lakh</div>
                  <button>View Details →</button>
                </div>
              </div>
              <div className="similar-car-item">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHvqoZg_WtRFS0bz8fGf9A01rgRpEuSjl01l5SmdxUC7RkqiYijm9oY5-R&s=10"
                  alt="Similar Car"
                />
                <div className="similar-car-info">
                  <h4>Hyundai Alcazar</h4>
                  <p>2023 | 15,000 km | Diesel</p>
                  <div className="similar-price">₹22.49 Lakh</div>
                  <button>View Details →</button>
                </div>
              </div>
              <div className="similar-car-item">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4bhk53n7KAczH3628b2MqcGq4lqZOrfx-cuNeSlchqQ&s"
                  alt="Similar Car"
                />
                <div className="similar-car-info">
                  <h4>MG Hector Plus</h4>
                  <p>2022 | 25,000 km | Petrol</p>
                  <div className="similar-price">₹20.99 Lakh</div>
                  <button>View Details →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default CarDetailsPage;
