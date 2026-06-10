import React, { useState, useEffect, useRef } from "react";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) console.log("Searching:", searchQuery);
  };

  return (
    <>
      <header className={`hdr${scrolled ? " hdr--stuck" : ""}`}>
        <div className="hdr__identity">
          <div className="hdr__container">
            <a href="/" className="brand">
              <div className="brand__mark">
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
              <div className="brand__wordmark">
                <span className="brand__name">MOTOR</span>
                <span className="brand__accent">LANE</span>
              </div>
            </a>

            <nav className="desk-nav">
              <a href="/cars" className="desk-nav__item">
                Buy
              </a>
              <a href="/sell" className="desk-nav__item">
                Sell
              </a>
              <a href="/about-us" className="desk-nav__item">
                About-Us
              </a>
              <a href="/blogs" className="desk-nav__item">
                Blogs
              </a>
            </nav>

            <form
              onSubmit={handleSearch}
              className={`searchbox${
                searchFocused ? " searchbox--active" : ""
              }`}
            >
              <i className="searchbox__ico ti ti-search" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Make, model, or keyword…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="searchbox__input"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="searchbox__clear"
                  onClick={() => {
                    setSearchQuery("");
                    inputRef.current?.focus();
                  }}
                >
                  <i className="ti ti-x" aria-hidden="true" />
                </button>
              )}
            </form>

            <div className="topbar-actions">
              <a href="/saved" className="icon-btn" aria-label="Saved cars">
                <i className="ti ti-heart" aria-hidden="true" />
              </a>
              <a href="/compare" className="icon-btn" aria-label="Compare">
                <i className="ti ti-transfer" aria-hidden="true" />
              </a>
              <a href="/sell" className="pill-btn">
                <i className="ti ti-plus" aria-hidden="true" />
                <span>List a Car</span>
              </a>
              <a
                href="/account"
                className="icon-btn account-btn"
                aria-label="Account"
              >
                <i className="ti ti-user-circle" aria-hidden="true" />
              </a>
              <button
                className={`burger${menuOpen ? " burger--open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>

        <div className="hdr__rail">
          <div className="hdr__container hdr__container--rail">
            <div className="rail-links">
              <a href="/cars/new-arrivals" className="rail-link rail-link--hot">
                New In
              </a>
              <a href="/cars/suvs" className="rail-link">
                SUV
              </a>
              <a href="/cars/sedans" className="rail-link">
                Sedan
              </a>
              <a href="/cars/hatchbacks" className="rail-link">
                Hatchback
              </a>
              <a href="/cars/electric" className="rail-link">
                Electric
              </a>
              <a href="/cars/luxury" className="rail-link">
                Luxury
              </a>
              <a href="/cars/under-10l" className="rail-link">
                Under ₹10L
              </a>
              <a href="/dealers" className="rail-link">
                Dealers
              </a>
            </div>
            <button className="loc-pill">
              <i className="ti ti-map-pin" aria-hidden="true" />
              <span>Mumbai</span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`drawer${menuOpen ? " drawer--open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="drawer__top">
          <a
            href="/"
            className="brand brand--sm"
            onClick={() => setMenuOpen(false)}
          >
            <div className="brand__mark">
              <svg width="30" height="30" viewBox="0 0 36 36" fill="none">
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
            <div className="brand__wordmark">
              <span className="brand__name">MOTOR</span>
              <span className="brand__accent">LANE</span>
            </div>
          </a>
          <button
            className="drawer__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <i className="ti ti-x" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer__search">
          <i className="ti ti-search drawer__search-ico" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search cars…"
            className="drawer__search-input"
          />
        </div>

        <nav className="drawer__nav">
          <div className="drawer__group">
            <span className="drawer__label">Shop</span>
            <a
              href="/buy"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-car" aria-hidden="true" />
              Buy a Car
            </a>
            <a
              href="/sell"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-tag" aria-hidden="true" />
              Sell Your Car
            </a>
            <a
              href="/finance"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-building-bank" aria-hidden="true" />
              Finance & Insurance
            </a>
          </div>
          <div className="drawer__group">
            <span className="drawer__label">Explore</span>
            <a
              href="/research"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-chart-bar" aria-hidden="true" />
              Car Research
            </a>
            <a
              href="/compare"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-transfer" aria-hidden="true" />
              Compare Vehicles
            </a>
            <a
              href="/dealers"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-map-pin" aria-hidden="true" />
              Find Dealers
            </a>
            <a
              href="/saved"
              className="drawer__link"
              onClick={() => setMenuOpen(false)}
            >
              <i className="ti ti-heart" aria-hidden="true" />
              Saved Cars
            </a>
          </div>
          <div className="drawer__group">
            <span className="drawer__label">Categories</span>
            <div className="drawer__chips">
              {[
                "SUV",
                "Sedan",
                "Hatchback",
                "Electric",
                "Luxury",
                "Under ₹10L",
              ].map((c) => (
                <a
                  key={c}
                  href={`/cars/${c.toLowerCase().replace(/\s+/g, "-")}`}
                  className="drawer__chip"
                >
                  {c}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="drawer__foot">
          <a href="/account" className="drawer__foot-link">
            <i className="ti ti-user-circle" aria-hidden="true" />
            Sign in / Register
          </a>
          <div className="drawer__stats">
            <span>2,400+ cars</span>
            <span className="drawer__dot" />
            <span>Mumbai</span>
            <span className="drawer__dot" />
            <span>4.8 ★</span>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div
          className="scrim"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}

export default Header;
