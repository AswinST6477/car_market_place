import React, { useState } from "react";

const SAMPLE_CARS = [
  {
    id: 1,
    emoji: "🚗",
    name: "Toyota Camry",
    year: 2020,
    price: 1250000,
    km: 28000,
    fuel: "Petrol",
    status: "Live",
    transmission: "Automatic",
  },
  {
    id: 2,
    emoji: "🏎️",
    name: "Honda Civic",
    year: 2019,
    price: 980000,
    km: 45000,
    fuel: "Petrol",
    status: "Live",
    transmission: "Manual",
  },
  {
    id: 3,
    emoji: "🚙",
    name: "Maruti Swift",
    year: 2021,
    price: 620000,
    km: 18000,
    fuel: "Petrol",
    status: "Sold",
    transmission: "Manual",
  },
  {
    id: 4,
    emoji: "🚕",
    name: "Hyundai i20",
    year: 2022,
    price: 710000,
    km: 9000,
    fuel: "Petrol",
    status: "Live",
    transmission: "Automatic",
  },
  {
    id: 5,
    emoji: "🚐",
    name: "Mahindra XUV300",
    year: 2020,
    price: 1050000,
    km: 35000,
    fuel: "Diesel",
    status: "Review",
    transmission: "Manual",
  },
  {
    id: 6,
    emoji: "🚗",
    name: "Kia Seltos",
    year: 2021,
    price: 1320000,
    km: 22000,
    fuel: "Petrol",
    status: "Live",
    transmission: "Automatic",
  },
  {
    id: 7,
    emoji: "🚙",
    name: "Tata Nexon EV",
    year: 2022,
    price: 1480000,
    km: 12000,
    fuel: "Electric",
    status: "Live",
    transmission: "Automatic",
  },
];

const statusClass = {
  Live: "badge-green",
  Sold: "badge-red",
  Review: "badge-amber",
  Draft: "badge-blue",
};

function CarInventory({ onEdit, onAdd }) {
  const [cars, setCars] = useState(SAMPLE_CARS);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = cars.filter((c) => {
    const matchSearch = `${c.name} ${c.year} ${c.fuel}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchStatus = filterStatus === "All" || c.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleDelete = (id) => {
    if (window.confirm("Remove this listing?")) {
      setCars((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div>
      <div className="section-title">Car Inventory</div>
      <div className="section-subtitle">
        {cars.length} total listings ·{" "}
        {cars.filter((c) => c.status === "Live").length} live
      </div>

      <div className="inventory-toolbar">
        <div className="search-box">
          <svg
            width="15"
            height="15"
            fill="none"
            stroke="#9ca3af"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            placeholder="Search cars…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option>All</option>
          <option>Live</option>
          <option>Sold</option>
          <option>Review</option>
          <option>Draft</option>
        </select>
        <button className="btn btn-primary" onClick={onAdd}>
          <svg
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add Car
        </button>
      </div>

      <div className="cars-table-wrap">
        <table className="cars-table">
          <thead>
            <tr>
              <th>Car</th>
              <th>Price</th>
              <th>Km · Fuel</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="5">
                  <div className="empty-state">
                    <svg
                      width="40"
                      height="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      viewBox="0 0 24 24"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.35-4.35" />
                    </svg>
                    <p>No cars match your search.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((car) => (
                <tr key={car.id}>
                  <td>
                    <div className="car-cell">
                      <div className="car-thumb">{car.emoji}</div>
                      <div>
                        <div className="car-name">{car.name}</div>
                        <div className="car-year">
                          {car.year} · {car.transmission}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="price-cell">
                    ₹{(car.price / 100000).toFixed(1)}L
                  </td>
                  <td style={{ color: "var(--text-secondary)", fontSize: 12 }}>
                    {(car.km / 1000).toFixed(0)}k km · {car.fuel}
                  </td>
                  <td>
                    <span className={`badge ${statusClass[car.status]}`}>
                      {car.status}
                    </span>
                  </td>
                  <td>
                    <div className="actions-cell">
                      <button
                        className="btn btn-ghost btn-sm"
                        title="Edit"
                        onClick={() => onEdit(car)}
                      >
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <button
                        className="btn btn-ghost btn-sm"
                        title="Delete"
                        onClick={() => handleDelete(car.id)}
                        style={{ color: "var(--primary)" }}
                      >
                        <svg
                          width="14"
                          height="14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                          <path d="M10 11v6M14 11v6" />
                          <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        <div className="table-pagination">
          <span>
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
          <div className="pagination-btns">
            <button className="page-btn">‹</button>
            <button className="page-btn active">1</button>
            <button className="page-btn">2</button>
            <button className="page-btn">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarInventory;
