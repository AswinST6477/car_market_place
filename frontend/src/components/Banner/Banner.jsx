import React, { useState } from "react";
import "./Banner.css";

const MAKES = [
  "Any Make",
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Honda",
  "Toyota",
  "Mahindra",
  "Kia",
  "Ford",
  "Volkswagen",
  "BMW",
  "Mercedes-Benz",
  "Audi",
];
const BUDGETS = [
  "Any Budget",
  "Under ₹3L",
  "₹3L – ₹6L",
  "₹6L – ₹10L",
  "₹10L – ₹15L",
  "₹15L – ₹25L",
  "Above ₹25L",
];
const TYPES = [
  "Any Type",
  "Sedan",
  "SUV",
  "Hatchback",
  "Electric",
  "MUV",
  "Luxury",
  "Pickup",
];

const STATS = [
  { value: "2,400+", label: "Cars Listed" },
  { value: "38", label: "Cities Covered" },
  { value: "4.8★", label: "Avg. Rating" },
  { value: "12K+", label: "Happy Buyers" },
];

function Banner() {
  const [make, setMake] = useState("");
  const [budget, setBudget] = useState("");
  const [type, setType] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Search:", { make, budget, type });
  };

  return (
    <section className="banner">
      <div className="banner__bg">
        <div className="banner__stripe banner__stripe--1" />
        <div className="banner__stripe banner__stripe--2" />
        <div className="banner__car-silhouette" aria-hidden="true">
          <svg
            viewBox="0 0 900 340"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <path
              d="M80 240 L140 160 Q160 140 200 132 L380 112 Q420 108 460 118 L640 148 Q700 162 740 190 L820 220 L830 240 L820 250 Q810 268 790 268 L760 268 Q750 240 720 240 Q690 240 680 268 L260 268 Q250 240 220 240 Q190 240 180 268 L120 268 Q90 268 80 250 Z"
              fill="white"
              fillOpacity="0.04"
            />
            <path
              d="M200 132 L240 132 L300 116 L440 108 L560 112 L640 148"
              stroke="white"
              strokeOpacity="0.08"
              strokeWidth="1.5"
              fill="none"
            />
            <rect
              x="240"
              y="130"
              width="120"
              height="46"
              rx="4"
              fill="white"
              fillOpacity="0.06"
            />
            <rect
              x="400"
              y="124"
              width="130"
              height="48"
              rx="4"
              fill="white"
              fillOpacity="0.06"
            />
            <circle
              cx="220"
              cy="255"
              r="28"
              stroke="white"
              strokeOpacity="0.12"
              strokeWidth="2"
              fill="white"
              fillOpacity="0.03"
            />
            <circle
              cx="220"
              cy="255"
              r="16"
              stroke="white"
              strokeOpacity="0.1"
              strokeWidth="1.5"
              fill="none"
            />
            <circle
              cx="720"
              cy="255"
              r="28"
              stroke="white"
              strokeOpacity="0.12"
              strokeWidth="2"
              fill="white"
              fillOpacity="0.03"
            />
            <circle
              cx="720"
              cy="255"
              r="16"
              stroke="white"
              strokeOpacity="0.1"
              strokeWidth="1.5"
              fill="none"
            />
          </svg>
        </div>
        <div className="banner__grid" aria-hidden="true" />
      </div>

      <div className="banner__container">
        <div className="banner__content">
          <div className="banner__eyebrow">
            <span className="banner__dot-live" />
            Mumbai's #1 Used Car Marketplace
          </div>

          <h1 className="banner__headline">
            Find Your Next
            <br />
            <span className="banner__headline--accent">Dream Car.</span>
          </h1>

          <p className="banner__sub">
            2,400+ verified cars from trusted dealers and private sellers across
            Mumbai. No hidden fees. No guesswork.
          </p>

          <form className="search-panel" onSubmit={handleSearch}>
            <div className="search-panel__selects">
              <div className="search-panel__field">
                <label className="search-panel__label">Make</label>
                <div className="search-panel__select-wrap">
                  <select
                    className="search-panel__select"
                    value={make}
                    onChange={(e) => setMake(e.target.value)}
                  >
                    {MAKES.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <i
                    className="ti ti-chevron-down search-panel__chevron"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="search-panel__divider" />

              <div className="search-panel__field">
                <label className="search-panel__label">Budget</label>
                <div className="search-panel__select-wrap">
                  <select
                    className="search-panel__select"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                  >
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                  <i
                    className="ti ti-chevron-down search-panel__chevron"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="search-panel__divider" />

              <div className="search-panel__field">
                <label className="search-panel__label">Type</label>
                <div className="search-panel__select-wrap">
                  <select
                    className="search-panel__select"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    {TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  <i
                    className="ti ti-chevron-down search-panel__chevron"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="search-panel__btn">
              <i className="ti ti-search" aria-hidden="true" />
              <span>Search Cars</span>
            </button>
          </form>

          <div className="banner__quick">
            <span className="banner__quick-label">Popular:</span>
            {["Swift", "Creta", "Nexon", "City", "i20", "Seltos"].map((car) => (
              <a
                key={car}
                href={`/cars/${car.toLowerCase()}`}
                className="banner__quick-tag"
              >
                {car}
              </a>
            ))}
          </div>
        </div>

        <div className="banner__stats">
          {STATS.map((s) => (
            <div key={s.label} className="stat-card">
              <span className="stat-card__value">{s.value}</span>
              <span className="stat-card__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Banner;
