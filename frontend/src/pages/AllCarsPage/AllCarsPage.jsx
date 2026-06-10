import React, { useState } from "react";
import Header from "../../components/Header/Header";

const PRIMARY = "#C0392B";

const CARS = [
  {
    id: 1,
    name: "2023 Mahindra Scorpio N",
    km: "69,176",
    fuel: "Diesel",
    transmission: "Manual",
    variant: "Z8 L",
    price: "12.35",
    emi: "21,148",
    originalPrice: "14.77",
    location: "Gurugram, Delhi NCR",
    year: 2023,
    category: "Cars24 Owned",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Scorpio+N",
  },
  {
    id: 2,
    name: "2024 Maruti Alto K10",
    km: "41,824",
    fuel: "Petrol",
    transmission: "Manual",
    variant: "VXI AGS",
    price: "4.56",
    emi: "8,044",
    originalPrice: "4.99",
    location: "Coimbatore, Tamil Nadu",
    year: 2024,
    category: "Cars24 Owned",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Alto+K10",
  },
  {
    id: 3,
    name: "2021 Hyundai Creta",
    km: "38,500",
    fuel: "Petrol",
    transmission: "Automatic",
    variant: "SX Executive",
    price: "13.90",
    emi: "24,500",
    originalPrice: "15.50",
    location: "Mumbai, Maharashtra",
    year: 2021,
    category: "Direct Seller",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Creta",
  },
  {
    id: 4,
    name: "2020 Honda City",
    km: "52,000",
    fuel: "Petrol",
    transmission: "CVT",
    variant: "ZX CVT",
    price: "11.25",
    emi: "19,800",
    originalPrice: "13.00",
    location: "Bengaluru, Karnataka",
    year: 2020,
    category: "Direct Seller",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Honda+City",
  },
  {
    id: 5,
    name: "2022 Tata Nexon EV",
    km: "28,000",
    fuel: "Electric",
    transmission: "Automatic",
    variant: "Max XZ+ LUX",
    price: "16.50",
    emi: "29,100",
    originalPrice: "19.00",
    location: "Pune, Maharashtra",
    year: 2022,
    category: "Cars24 Owned",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Nexon+EV",
  },
  {
    id: 6,
    name: "2019 Maruti Swift",
    km: "74,300",
    fuel: "Petrol",
    transmission: "Manual",
    variant: "ZXi+",
    price: "6.80",
    emi: "11,990",
    originalPrice: "8.20",
    location: "Chennai, Tamil Nadu",
    year: 2019,
    category: "Direct Seller",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Swift",
  },
  {
    id: 7,
    name: "2022 Kia Seltos",
    km: "31,000",
    fuel: "Diesel",
    transmission: "DCT",
    variant: "HTX Plus",
    price: "15.60",
    emi: "27,500",
    originalPrice: "17.80",
    location: "Hyderabad, Telangana",
    year: 2022,
    category: "Cars24 Owned",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Seltos",
  },
  {
    id: 8,
    name: "2020 Toyota Fortuner",
    km: "62,100",
    fuel: "Diesel",
    transmission: "Automatic",
    variant: "2.8 4WD",
    price: "29.90",
    emi: "52,700",
    originalPrice: "34.50",
    location: "Delhi, NCR",
    year: 2020,
    category: "Direct Seller",
    img: "https://placehold.co/400x220/e8e8e8/999?text=Fortuner",
  },
];

const BRANDS = [
  "Maruti",
  "Hyundai",
  "Tata",
  "Honda",
  "Mahindra",
  "Kia",
  "Toyota",
];
const FUEL_TYPES = ["Petrol", "Diesel", "Electric", "CNG"];
const TRANSMISSIONS = ["Manual", "Automatic", "CVT", "DCT", "AMT"];

export default function AllCarsPage() {
  const [search, setSearch] = useState("");
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedFuels, setSelectedFuels] = useState([]);
  const [selectedTransmissions, setSelectedTransmissions] = useState([]);
  const [budget, setBudget] = useState(5000000);
  const [sortBy, setSortBy] = useState("Best Match");
  const [wishlist, setWishlist] = useState([]);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const toggleItem = (list, setList, item) => {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const filtered = CARS.filter((car) => {
    const matchSearch = car.name.toLowerCase().includes(search.toLowerCase());
    const matchBrand =
      selectedBrands.length === 0 ||
      selectedBrands.some((b) => car.name.includes(b));
    const matchFuel =
      selectedFuels.length === 0 || selectedFuels.includes(car.fuel);
    const matchTransmission =
      selectedTransmissions.length === 0 ||
      selectedTransmissions.includes(car.transmission);
    const matchBudget = parseFloat(car.price) * 100000 <= budget;
    return (
      matchSearch && matchBrand && matchFuel && matchTransmission && matchBudget
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "Price: Low to High")
      return parseFloat(a.price) - parseFloat(b.price);
    if (sortBy === "Price: High to Low")
      return parseFloat(b.price) - parseFloat(a.price);
    if (sortBy === "Newest First") return b.year - a.year;
    return 0;
  });

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedFuels([]);
    setSelectedTransmissions([]);
    setBudget(5000000);
  };

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "#F7F7F7",
        minHeight: "100vh",
        color: "#1a1a1a",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        rel="stylesheet"
      />

      <Header />

      <div
        style={{
          display: "flex",
          maxWidth: 1400,
          margin: "0 auto",
          padding: "24px 16px",
          gap: 24,
        }}
      >
        {/* Desktop Sidebar Filter */}
        <aside
          style={{
            width: 260,
            flexShrink: 0,
            display: "none",
            "@media (min-width: 768px)": { display: "block" },
          }}
          className="desktop-filter"
        >
          <FilterSidebar
            selectedBrands={selectedBrands}
            setSelectedBrands={setSelectedBrands}
            selectedFuels={selectedFuels}
            setSelectedFuels={setSelectedFuels}
            selectedTransmissions={selectedTransmissions}
            setSelectedTransmissions={setSelectedTransmissions}
            budget={budget}
            setBudget={setBudget}
            clearAllFilters={clearAllFilters}
          />
        </aside>

        {/* Mobile Filter Drawer */}
        {isFilterDrawerOpen && (
          <>
            <div
              onClick={() => setIsFilterDrawerOpen(false)}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.5)",
                zIndex: 1000,
              }}
            />
            <div
              style={{
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                background: "#fff",
                borderRadius: "16px 16px 0 0",
                maxHeight: "80vh",
                overflowY: "auto",
                zIndex: 1001,
                animation: "slideUp 0.3s ease-out",
              }}
            >
              <div
                style={{
                  padding: "16px",
                  borderBottom: "1px solid #E8E8E8",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  position: "sticky",
                  top: 0,
                  background: "#fff",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 18 }}>Filters</span>
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  style={{
                    background: "none",
                    border: "none",
                    fontSize: 20,
                    cursor: "pointer",
                  }}
                >
                  ✕
                </button>
              </div>
              <div style={{ padding: "0 16px 16px" }}>
                <FilterSidebar
                  selectedBrands={selectedBrands}
                  setSelectedBrands={setSelectedBrands}
                  selectedFuels={selectedFuels}
                  setSelectedFuels={setSelectedFuels}
                  selectedTransmissions={selectedTransmissions}
                  setSelectedTransmissions={setSelectedTransmissions}
                  budget={budget}
                  setBudget={setBudget}
                  clearAllFilters={clearAllFilters}
                />
                <button
                  onClick={() => setIsFilterDrawerOpen(false)}
                  style={{
                    width: "100%",
                    background: PRIMARY,
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px",
                    fontWeight: 600,
                    fontSize: 16,
                    cursor: "pointer",
                    marginTop: 16,
                  }}
                >
                  Apply Filters
                </button>
              </div>
            </div>
            <style>{`
              @keyframes slideUp {
                from {
                  transform: translateY(100%);
                }
                to {
                  transform: translateY(0);
                }
              }
            `}</style>
          </>
        )}

        <main style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <span style={{ fontWeight: 700, fontSize: 18 }}>Used Cars</span>
              <span style={{ color: "#888", fontSize: 14, marginLeft: 8 }}>
                ({sorted.length} results)
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                style={{
                  background: "#fff",
                  border: "1.5px solid #E8E8E8",
                  borderRadius: 8,
                  padding: "6px 12px",
                  fontSize: 13,
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                }}
                className="filter-button-mobile"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#333"
                  strokeWidth="2"
                >
                  <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
                  <circle cx="4" cy="12" r="2" />
                  <circle cx="12" cy="10" r="2" />
                  <circle cx="20" cy="14" r="2" />
                </svg>
                Filter
              </button>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  border: "1.5px solid #E8E8E8",
                  borderRadius: 8,
                  padding: "6px 10px",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "#1a1a1a",
                  background: "#fff",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                {[
                  "Best Match",
                  "Price: Low to High",
                  "Price: High to Low",
                  "Newest First",
                ].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>

          {sorted.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "80px 0", color: "#999" }}
            >
              <div style={{ fontSize: 48, marginBottom: 12 }}>🚗</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>
                No cars match your filters
              </div>
              <div style={{ fontSize: 14, marginTop: 4 }}>
                Try adjusting your budget or selections
              </div>
            </div>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: 16,
              }}
            >
              {sorted.map((car) => (
                <CarCard
                  key={car.id}
                  car={car}
                  wishlisted={wishlist.includes(car.id)}
                  onWishlist={() => toggleWishlist(car.id)}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .filter-button-mobile {
            display: none !important;
          }
          .desktop-filter {
            display: block !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-filter {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}

function FilterSidebar({
  selectedBrands,
  setSelectedBrands,
  selectedFuels,
  setSelectedFuels,
  selectedTransmissions,
  setSelectedTransmissions,
  budget,
  setBudget,
  clearAllFilters,
}) {
  const toggleItem = (list, setList, item) => {
    setList(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 12,
        border: "1px solid #E8E8E8",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #E8E8E8",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontWeight: 700, fontSize: 15 }}>Filters</span>
        <button
          onClick={clearAllFilters}
          style={{
            background: "none",
            border: "none",
            color: PRIMARY,
            fontSize: 13,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Clear all
        </button>
      </div>

      <div
        style={{
          padding: "16px 20px",
          borderBottom: "1px solid #F0F0F0",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            fontSize: 13,
            marginBottom: 12,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            color: "#666",
          }}
        >
          Budget
        </div>
        <input
          type="range"
          min={100000}
          max={5000000}
          step={50000}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          style={{ width: "100%", accentColor: PRIMARY }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 13,
            marginTop: 6,
            color: "#444",
          }}
        >
          <span>₹1L</span>
          <span style={{ fontWeight: 600, color: PRIMARY }}>
            Up to ₹{(budget / 100000).toFixed(0)}L
          </span>
        </div>
      </div>

      <FilterSection title="Brand">
        {BRANDS.map((brand) => (
          <CheckItem
            key={brand}
            label={brand}
            checked={selectedBrands.includes(brand)}
            onChange={() =>
              toggleItem(selectedBrands, setSelectedBrands, brand)
            }
          />
        ))}
      </FilterSection>

      <FilterSection title="Fuel Type">
        {FUEL_TYPES.map((fuel) => (
          <CheckItem
            key={fuel}
            label={fuel}
            checked={selectedFuels.includes(fuel)}
            onChange={() => toggleItem(selectedFuels, setSelectedFuels, fuel)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Transmission">
        {TRANSMISSIONS.map((t) => (
          <CheckItem
            key={t}
            label={t}
            checked={selectedTransmissions.includes(t)}
            onChange={() =>
              toggleItem(selectedTransmissions, setSelectedTransmissions, t)
            }
          />
        ))}
      </FilterSection>
    </div>
  );
}

function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ borderBottom: "1px solid #F0F0F0" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          padding: "14px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span
          style={{
            fontWeight: 600,
            fontSize: 13,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
            color: "#666",
          }}
        >
          {title}
        </span>
        <span
          style={{
            color: "#999",
            fontSize: 16,
            transform: open ? "rotate(180deg)" : "none",
            transition: "transform 0.2s",
          }}
        >
          ▾
        </span>
      </button>
      {open && <div style={{ padding: "4px 20px 14px" }}>{children}</div>}
    </div>
  );
}

function CheckItem({ label, checked, onChange }) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "5px 0",
        cursor: "pointer",
        fontSize: 14,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        style={{ accentColor: PRIMARY, width: 15, height: 15 }}
      />
      <span
        style={{
          color: checked ? PRIMARY : "#333",
          fontWeight: checked ? 600 : 400,
        }}
      >
        {label}
      </span>
    </label>
  );
}

function CarCard({ car, wishlisted, onWishlist }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "#fff",
        borderRadius: 12,
        border: `1.5px solid ${hovered ? PRIMARY : "#E8E8E8"}`,
        overflow: "hidden",
        transition: "border-color 0.2s, box-shadow 0.2s",
        boxShadow: hovered
          ? "0 4px 20px rgba(192,57,43,0.10)"
          : "0 1px 4px rgba(0,0,0,0.04)",
        cursor: "pointer",
      }}
    >
      <div style={{ position: "relative" }}>
        <img
          src={car.img}
          alt={car.name}
          style={{
            width: "100%",
            height: 180,
            objectFit: "cover",
            display: "block",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 10,
            left: 10,
            background: "rgba(26,26,26,0.72)",
            color: "#fff",
            fontSize: 11,
            fontWeight: 600,
            padding: "3px 8px",
            borderRadius: 4,
            backdropFilter: "blur(4px)",
          }}
        >
          {car.category}
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWishlist();
          }}
          style={{
            position: "absolute",
            top: 8,
            right: 10,
            background: "rgba(255,255,255,0.9)",
            border: "none",
            borderRadius: "50%",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 1px 4px rgba(0,0,0,0.12)",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={wishlisted ? PRIMARY : "none"}
            stroke={wishlisted ? PRIMARY : "#888"}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </button>
      </div>

      <div style={{ padding: "14px 16px 16px" }}>
        <div
          style={{
            fontWeight: 700,
            fontSize: 15,
            marginBottom: 6,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {car.name}
        </div>

        <div
          style={{
            display: "flex",
            gap: 6,
            flexWrap: "wrap",
            marginBottom: 12,
          }}
        >
          {[car.km + " km", car.fuel, car.transmission, car.variant].map(
            (tag) => (
              <span
                key={tag}
                style={{
                  background: "#F2F2F2",
                  color: "#555",
                  fontSize: 11,
                  fontWeight: 500,
                  padding: "3px 8px",
                  borderRadius: 4,
                }}
              >
                {tag}
              </span>
            )
          )}
        </div>

        <div
          style={{
            borderLeft: `3px solid ${PRIMARY}`,
            paddingLeft: 10,
            marginBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ fontSize: 20, fontWeight: 800, color: "#1a1a1a" }}>
              ₹{car.price}L
            </span>
            <span
              style={{
                fontSize: 13,
                color: "#aaa",
                textDecoration: "line-through",
              }}
            >
              ₹{car.originalPrice}L
            </span>
          </div>
          <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>
            EMI ₹{car.emi}/mo*
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontSize: 12,
            color: "#888",
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C0392B"
            strokeWidth="2.5"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {car.location}
        </div>
      </div>
    </div>
  );
}
