import React from "react";
import "./AboutUs.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";

function AboutUs() {
  const stats = [
    { value: "10+", label: "Years of Excellence", icon: "🏆" },
    { value: "50,000+", label: "Happy Customers", icon: "😊" },
    { value: "200+", label: "Cities Served", icon: "📍" },
    { value: "1Cr+", label: "Inspections Done", icon: "🔧" },
  ];

  const teamMembers = [
    {
      name: "Rahul Mehta",
      role: "Founder & CEO",
      avatar: "👨‍💼",
      quote: "Making car buying honest and transparent",
    },
    {
      name: "Kavita Singh",
      role: "Head of Quality",
      avatar: "👩‍🔧",
      quote: "Every car tells a story, we ensure it's a good one",
    },
    {
      name: "Arjun Nair",
      role: "Customer Success",
      avatar: "🧑‍💻",
      quote: "Your happiness is our success metric",
    },
    {
      name: "Divya Sharma",
      role: "Operations Lead",
      avatar: "👩‍💼",
      quote: "Smooth delivery experience guaranteed",
    },
  ];

  const achievements = [
    { number: "4.8", text: "Google Rating", detail: "From 15,000+ reviews" },
    {
      number: "98%",
      text: "Customer Trust",
      detail: "Would recommend to friends",
    },
    {
      number: "2Hrs",
      text: "Response Time",
      detail: "Average customer support",
    },
  ];

  return (
    <>
      <Header />
      <div className="about-wrapper">
        <div className="hero-banner">
          <div className="hero-bg-pattern"></div>
          <div className="hero-content-box">
            <span className="since-badge">SINCE 2014</span>
            <h1>
              We're on a mission to
              <br />
              change the way India{" "}
              <span className="accent-text">buys used cars</span>
            </h1>
            <p>
              Trust, transparency, and technology - the three pillars that make
              CarDeals India the most loved used car platform.
            </p>
            <div className="hero-achievements">
              {achievements.map((item, idx) => (
                <div className="achievement-item" key={idx}>
                  <strong>{item.number}</strong>
                  <span>{item.text}</span>
                  <small>{item.detail}</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="stats-strip">
          {stats.map((stat, idx) => (
            <div className="stat-block" key={idx}>
              <span className="stat-icon">{stat.icon}</span>
              <div>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="about-container-new">
          <div className="story-block">
            <div className="story-text">
              <div className="section-label">Our Story</div>
              <h2>
                From a small garage to India's most trusted used car platform
              </h2>
              <p>
                What started as a small operation in Mumbai's Andheri East has
                grown into a nationwide network of quality pre-owned cars. Our
                founder, Rahul Mehta, identified a critical gap in the used car
                market - the lack of trust and transparency.
              </p>
              <p>
                Today, we've helped over 50,000 families drive home in their
                dream cars with complete peace of mind. Every car on our
                platform undergoes a rigorous 150-point inspection and comes
                with a comprehensive warranty.
              </p>
              <div className="story-quote">
                <span className="quote-mark">"</span>
                <p>
                  We don't just sell cars, we build relationships that last a
                  lifetime.
                </p>
                <cite>- Rahul Mehta, Founder</cite>
              </div>
            </div>
            <div className="story-image-grid">
              <div className="grid-item grid-main">
                <span className="image-placeholder">🚗</span>
              </div>
              <div className="grid-item grid-small">
                <span className="image-placeholder">🔧</span>
              </div>
              <div className="grid-item grid-small">
                <span className="image-placeholder">🤝</span>
              </div>
            </div>
          </div>

          <div className="value-props">
            <div className="section-header-light">
              <span className="section-label">Why Choose Us</span>
              <h2>What makes us different?</h2>
              <p>
                We've redefined the used car experience with these core
                principles
              </p>
            </div>
            <div className="props-grid">
              <div className="prop-card">
                <div className="prop-icon">🔍</div>
                <h3>150-Point Check</h3>
                <p>
                  Every car undergoes rigorous inspection by certified mechanics
                  before listing
                </p>
              </div>
              <div className="prop-card">
                <div className="prop-icon">📋</div>
                <h3>Full History Report</h3>
                <p>
                  Complete service records, ownership history, and accident
                  report available
                </p>
              </div>
              <div className="prop-card">
                <div className="prop-icon">🛡️</div>
                <h3>1 Year Warranty</h3>
                <p>
                  Comprehensive warranty coverage on engine, transmission, and
                  electricals
                </p>
              </div>
              <div className="prop-card">
                <div className="prop-icon">🚚</div>
                <h3>Free Home Delivery</h3>
                <p>
                  Pan India delivery with proper insurance and documentation
                  support
                </p>
              </div>
              <div className="prop-card">
                <div className="prop-icon">💰</div>
                <h3>Price Match Guarantee</h3>
                <p>Find a better price? We'll match it. No questions asked</p>
              </div>
              <div className="prop-card">
                <div className="prop-icon">💬</div>
                <h3>24/7 Support</h3>
                <p>
                  Dedicated customer support team always ready to assist you
                </p>
              </div>
            </div>
          </div>

          <div className="numbers-showcase">
            <div className="numbers-bg"></div>
            <div className="numbers-content">
              <h2>
                By the <span className="accent-text">Numbers</span>
              </h2>
              <div className="numbers-grid">
                <div className="number-item">
                  <span className="number-big">10+</span>
                  <span className="number-desc">
                    Years of industry experience
                  </span>
                </div>
                <div className="number-item">
                  <span className="number-big">50K</span>
                  <span className="number-desc">Cars sold successfully</span>
                </div>
                <div className="number-item">
                  <span className="number-big">1Cr+</span>
                  <span className="number-desc">Inspections performed</span>
                </div>
                <div className="number-item">
                  <span className="number-big">200+</span>
                  <span className="number-desc">
                    Cities covered across India
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="team-showcase">
            <div className="section-header-light">
              <span className="section-label">The Dream Team</span>
              <h2>Meet the faces behind CarDeals</h2>
              <p>Passionate experts dedicated to your car buying journey</p>
            </div>
            <div className="team-flex">
              {teamMembers.map((member, idx) => (
                <div className="team-profile" key={idx}>
                  <div className="profile-avatar">{member.avatar}</div>
                  <h4>{member.name}</h4>
                  <span className="profile-role">{member.role}</span>
                  <p className="profile-quote">"{member.quote}"</p>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonial-highlight">
            <div className="testimonial-card-large">
              <div className="testimonial-quote-icon">“</div>
              <p className="testimonial-text">
                The best decision I made was buying my used car from CarDeals.
                The entire process was smooth, transparent, and hassle-free. The
                car was exactly as described and the delivery was on time.
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">👨</div>
                <div>
                  <strong>Vikram Raj</strong>
                  <span>Hyderabad • Bought BMW 3 Series</span>
                </div>
              </div>
            </div>
          </div>

          <div className="brands-trust">
            <div className="section-header-light">
              <span className="section-label">Trusted By</span>
              <h2>Industry leaders trust us</h2>
            </div>
            <div className="brands-row">
              <span className="brand-name">HDFC Bank</span>
              <span className="brand-name">ICICI Bank</span>
              <span className="brand-name">Bajaj Finance</span>
              <span className="brand-name">CarDekho</span>
              <span className="brand-name">PolicyBazaar</span>
            </div>
          </div>

          <div className="final-cta">
            <div className="cta-block">
              <div className="cta-left">
                <h3>Ready to find your perfect car?</h3>
                <p>
                  Browse 500+ quality checked cars available for test drive
                  today
                </p>
              </div>
              <div className="cta-right">
                <button className="cta-btn-primary">Browse Cars →</button>
                <button className="cta-btn-secondary">Contact Us →</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default AboutUs;
