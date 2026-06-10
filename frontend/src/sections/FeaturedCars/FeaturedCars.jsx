import React, { useState } from "react";
import "./FeaturedCars.css";

const CARS = [
  {
    id: 1,
    make: "Maruti Suzuki",
    model: "Swift ZXi",
    year: 2022,
    price: 720000,
    km: 18400,
    fuel: "Petrol",
    transmission: "Manual",
    location: "Andheri, Mumbai",
    badge: "Featured",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&q=80",
    rating: 4.7,
    owners: 1,
  },
  {
    id: 2,
    make: "Hyundai",
    model: "Creta SX",
    year: 2021,
    price: 1390000,
    km: 32000,
    fuel: "Diesel",
    transmission: "Automatic",
    location: "Bandra, Mumbai",
    badge: "New In",
    img: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80",
    rating: 4.9,
    owners: 1,
  },
  {
    id: 3,
    make: "Tata",
    model: "Nexon EV Max",
    year: 2023,
    price: 1650000,
    km: 9200,
    fuel: "Electric",
    transmission: "Automatic",
    location: "Powai, Mumbai",
    badge: "Electric",
    img: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&q=80",
    rating: 4.8,
    owners: 1,
  },
  {
    id: 4,
    make: "Honda",
    model: "City 4th Gen",
    year: 2020,
    price: 890000,
    km: 47000,
    fuel: "Petrol",
    transmission: "CVT",
    location: "Thane, Mumbai",
    badge: null,
    img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&q=80",
    rating: 4.5,
    owners: 2,
  },
  {
    id: 5,
    make: "Kia",
    model: "Seltos HTX+",
    year: 2022,
    price: 1520000,
    km: 21600,
    fuel: "Petrol",
    transmission: "Automatic",
    location: "Worli, Mumbai",
    badge: "Top Pick",
    img: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=600&q=80",
    rating: 4.8,
    owners: 1,
  },
  {
    id: 6,
    make: "Toyota",
    model: "Innova Crysta",
    year: 2019,
    price: 1180000,
    km: 68000,
    fuel: "Diesel",
    transmission: "Manual",
    location: "Goregaon, Mumbai",
    badge: null,
    img: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    rating: 4.6,
    owners: 2,
  },
];

const FILTERS = [
  "All",
  "Petrol",
  "Diesel",
  "Electric",
  "Automatic",
  "Under ₹10L",
];

function formatPrice(p) {
  if (p >= 100000) return `₹${(p / 100000).toFixed(1)}L`;
  return `₹${(p / 1000).toFixed(0)}K`;
}

function formatKm(k) {
  return k.toLocaleString("en-IN") + " km";
}

export default function FeaturedCars() {
  const [active, setActive] = useState("All");
  const [saved, setSaved] = useState(new Set());

  const filtered = CARS.filter((c) => {
    if (active === "All") return true;
    if (active === "Under ₹10L") return c.price < 1000000;
    if (active === "Automatic")
      return c.transmission === "Automatic" || c.transmission === "CVT";
    return c.fuel === active;
  });

  const toggleSave = (id) => {
    setSaved((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <section className="fc">
      <div className="fc__container">
        <div className="fc__header">
          <div className="fc__title-block">
            <span className="fc__eyebrow">Browse Inventory</span>
            <h2 className="fc__title">Featured Cars</h2>
          </div>
          <a href="/cars" className="fc__view-all">
            View all listings
            <i className="ti ti-arrow-right" aria-hidden="true" />
          </a>
        </div>

        <div className="fc__filters" role="group" aria-label="Filter cars">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`fc__filter${active === f ? " fc__filter--on" : ""}`}
              onClick={() => setActive(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="fc__grid">
          {filtered.map((car) => (
            <article key={car.id} className="car-card">
              <div className="car-card__img-wrap">
                <img
                  src={car.img}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  className="car-card__img"
                  loading="lazy"
                />
                {car.badge && (
                  <span
                    className={`car-card__badge car-card__badge--${car.badge
                      .toLowerCase()
                      .replace(/\s/g, "-")}`}
                  >
                    {car.badge}
                  </span>
                )}
                <button
                  className={`car-card__save${
                    saved.has(car.id) ? " car-card__save--saved" : ""
                  }`}
                  onClick={() => toggleSave(car.id)}
                  aria-label={
                    saved.has(car.id) ? "Remove from saved" : "Save car"
                  }
                >
                  <i
                    className={`ti ${
                      saved.has(car.id) ? "ti-heart-filled" : "ti-heart"
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div className="car-card__fuel-pill">
                  {car.fuel === "Electric" ? (
                    <>
                      <i className="ti ti-bolt" aria-hidden="true" />
                      {car.fuel}
                    </>
                  ) : (
                    <>{car.fuel}</>
                  )}
                </div>
              </div>

              <div className="car-card__body">
                <div className="car-card__top">
                  <div>
                    <p className="car-card__make">{car.make}</p>
                    <h3 className="car-card__model">
                      {car.year} {car.model}
                    </h3>
                  </div>
                  <div className="car-card__price">
                    {formatPrice(car.price)}
                  </div>
                </div>

                <div className="car-card__specs">
                  <span className="car-card__spec">
                    <i className="ti ti-dashboard" aria-hidden="true" />
                    {formatKm(car.km)}
                  </span>
                  <span className="car-card__spec-dot" />
                  <span className="car-card__spec">
                    <i className="ti ti-manual-gearbox" aria-hidden="true" />
                    {car.transmission}
                  </span>
                  <span className="car-card__spec-dot" />
                  <span className="car-card__spec">
                    <i className="ti ti-user" aria-hidden="true" />
                    {car.owners === 1 ? "1st owner" : `${car.owners} owners`}
                  </span>
                </div>

                <div className="car-card__footer">
                  <div className="car-card__location">
                    <i className="ti ti-map-pin" aria-hidden="true" />
                    {car.location}
                  </div>
                  <div className="car-card__rating">
                    <i className="ti ti-star-filled" aria-hidden="true" />
                    {car.rating}
                  </div>
                </div>

                <a href={`/cars/${car.id}`} className="car-card__cta">
                  View Details
                  <i className="ti ti-arrow-right" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="fc__empty">
            <i className="ti ti-car-off" aria-hidden="true" />
            <p>No cars match this filter right now.</p>
            <button className="fc__reset" onClick={() => setActive("All")}>
              Clear filter
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
