import React, { useState } from "react";
import "./BrowseByBrand.css";

const BRANDS = [
  { name: "Maruti Suzuki", count: 412, abbr: "MS", color: "#005aab" },
  { name: "Hyundai", count: 318, abbr: "HY", color: "#002c5f" },
  { name: "Tata", count: 276, abbr: "TA", color: "#00539b" },
  { name: "Honda", count: 198, abbr: "HO", color: "#cc0000" },
  { name: "Toyota", count: 187, abbr: "TO", color: "#eb0a1e" },
  { name: "Mahindra", count: 163, abbr: "MH", color: "#c8102e" },
  { name: "Kia", count: 141, abbr: "KI", color: "#05141f" },
  { name: "Volkswagen", count: 98, abbr: "VW", color: "#001e50" },
  { name: "Ford", count: 87, abbr: "FD", color: "#003478" },
  { name: "Renault", count: 76, abbr: "RN", color: "#efdf00" },
  { name: "Skoda", count: 64, abbr: "SK", color: "#4ba82e" },
  { name: "BMW", count: 52, abbr: "BM", color: "#1c69d4" },
  { name: "Mercedes-Benz", count: 47, abbr: "MB", color: "#222222" },
  { name: "Audi", count: 39, abbr: "AU", color: "#bb0a30" },
  { name: "MG", count: 34, abbr: "MG", color: "#c8102e" },
  { name: "Jeep", count: 28, abbr: "JP", color: "#2b5c2e" },
];

const POPULAR = BRANDS.slice(0, 8);
const ALL = BRANDS;

export default function BrowseByBrand() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? ALL : POPULAR;

  return (
    <section className="bbb">
      <div className="bbb__container">
        <div className="bbb__header">
          <div>
            <span className="bbb__eyebrow">Shop Smarter</span>
            <h2 className="bbb__title">Browse by Brand</h2>
          </div>
          <a href="/brands" className="bbb__view-all">
            All brands
            <i className="ti ti-arrow-right" aria-hidden="true" />
          </a>
        </div>

        <div className={`bbb__grid${showAll ? " bbb__grid--expanded" : ""}`}>
          {visible.map((brand) => (
            <a
              key={brand.name}
              href={`/cars/${brand.name.toLowerCase().replace(/\s+/g, "-")}`}
              className="brand-tile"
              aria-label={`Browse ${brand.name} — ${brand.count} cars`}
            >
              <div
                className="brand-tile__logo"
                style={{ "--brand-color": brand.color }}
              >
                <span className="brand-tile__abbr">{brand.abbr}</span>
                <div className="brand-tile__ring" />
              </div>
              <div className="brand-tile__info">
                <span className="brand-tile__name">{brand.name}</span>
                <span className="brand-tile__count">{brand.count} cars</span>
              </div>
              <i
                className="ti ti-chevron-right brand-tile__arrow"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {!showAll && (
          <div className="bbb__expand">
            <button
              className="bbb__expand-btn"
              onClick={() => setShowAll(true)}
            >
              <i className="ti ti-grid-dots" aria-hidden="true" />
              Show all {ALL.length} brands
            </button>
          </div>
        )}

        <div className="bbb__cta-band">
          <div className="bbb__cta-text">
            <h3 className="bbb__cta-title">Don't see your brand?</h3>
            <p className="bbb__cta-sub">
              We're adding new makes every week. Tell us what you're looking
              for.
            </p>
          </div>
          <a href="/request-brand" className="bbb__cta-btn">
            Request a Brand
            <i className="ti ti-arrow-right" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
