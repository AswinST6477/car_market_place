import React, { useState } from "react";
import "./Footer.css";

const LINKS = {
  Buy: [
    { label: "Browse All Cars", href: "/cars" },
    { label: "New Arrivals", href: "/cars/new-arrivals" },
    { label: "Electric Cars", href: "/cars/electric" },
    { label: "Cars Under ₹10L", href: "/cars/under-10l" },
    { label: "Luxury Cars", href: "/cars/luxury" },
    { label: "Find Dealers", href: "/dealers" },
  ],
  Sell: [
    { label: "List Your Car", href: "/sell" },
    { label: "Get a Free Valuation", href: "/valuation" },
    { label: "Sell Instantly", href: "/sell/instant" },
    { label: "Dealer Portal", href: "/dealers/portal" },
  ],
  Resources: [
    { label: "Car Research", href: "/research" },
    { label: "Compare Vehicles", href: "/compare" },
    { label: "Finance Calculator", href: "/finance" },
    { label: "Insurance", href: "/insurance" },
    { label: "Blog & Guides", href: "/blog" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Contact", href: "/contact" },
    { label: "Sitemap", href: "/sitemap" },
  ],
};

const SOCIALS = [
  { icon: "ti-brand-instagram", href: "#", label: "Instagram" },
  { icon: "ti-brand-x", href: "#", label: "X (Twitter)" },
  { icon: "ti-brand-facebook", href: "#", label: "Facebook" },
  { icon: "ti-brand-youtube", href: "#", label: "YouTube" },
  { icon: "ti-brand-linkedin", href: "#", label: "LinkedIn" },
];

const BADGES = [
  { icon: "ti-shield-check", text: "Verified Listings" },
  { icon: "ti-lock", text: "Secure Payments" },
  { icon: "ti-refresh", text: "7-Day Returns" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="ft">
      <div className="ft__top">
        <div className="ft__container">
          <div className="ft__brand-col">
            <a href="/" className="ft__logo">
              <div className="ft__logo-mark">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <rect width="36" height="36" rx="8" fill="#C0392B" />
                  <path
                    d="M7 22 L11 13 L18 11 L25 13 L29 22"
                    stroke="white"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path d="M5 22 H31 L29 26 H7 Z" fill="white" />
                  <circle cx="11" cy="27" r="2.5" fill="#C0392B" />
                  <circle cx="25" cy="27" r="2.5" fill="#C0392B" />
                  <rect
                    x="14"
                    y="14"
                    width="8"
                    height="5"
                    rx="1"
                    fill="#C0392B"
                  />
                </svg>
              </div>
              <div className="ft__wordmark">
                <span className="ft__wordmark-main">MOTOR</span>
                <span className="ft__wordmark-accent">LANE</span>
              </div>
            </a>

            <p className="ft__tagline">
              Mumbai's most trusted marketplace for buying and selling pre-owned
              cars. Verified. Transparent. Yours.
            </p>

            <div className="ft__badges">
              {BADGES.map((b) => (
                <div key={b.text} className="ft__badge">
                  <i className={`ti ${b.icon}`} aria-hidden="true" />
                  <span>{b.text}</span>
                </div>
              ))}
            </div>

            <div className="ft__socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="ft__social"
                  aria-label={s.label}
                >
                  <i className={`ti ${s.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="ft__links-grid">
            {Object.entries(LINKS).map(([group, items]) => (
              <div key={group} className="ft__link-col">
                <h4 className="ft__col-title">{group}</h4>
                <ul className="ft__col-list">
                  {items.map((item) => (
                    <li key={item.label}>
                      <a href={item.href} className="ft__link">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ft__newsletter">
        <div className="ft__container ft__container--newsletter">
          <div className="ft__nl-text">
            <h3 className="ft__nl-title">New cars, straight to your inbox</h3>
            <p className="ft__nl-sub">
              Get weekly alerts on freshly listed cars that match your
              preferences.
            </p>
          </div>
          {subscribed ? (
            <div className="ft__nl-success">
              <i className="ti ti-circle-check" aria-hidden="true" />
              You're subscribed! We'll be in touch soon.
            </div>
          ) : (
            <form className="ft__nl-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="ft__nl-input"
                required
              />
              <button type="submit" className="ft__nl-btn">
                Subscribe
                <i className="ti ti-arrow-right" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="ft__bottom">
        <div className="ft__container ft__container--bottom">
          <p className="ft__copy">
            © {new Date().getFullYear()} MotorLane Technologies Pvt. Ltd. All
            rights reserved.
          </p>
          <div className="ft__legal">
            <a href="/privacy" className="ft__legal-link">
              Privacy Policy
            </a>
            <span className="ft__legal-dot" />
            <a href="/terms" className="ft__legal-link">
              Terms of Use
            </a>
            <span className="ft__legal-dot" />
            <a href="/cookies" className="ft__legal-link">
              Cookie Policy
            </a>
            <span className="ft__legal-dot" />
            <a href="/grievance" className="ft__legal-link">
              Grievance Officer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
