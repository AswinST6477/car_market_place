import React, { useState, useEffect } from "react";

const FEATURES = [
  "ABS",
  "Airbags",
  "Power Steering",
  "Power Windows",
  "AC",
  "Sunroof",
  "Reverse Camera",
  "Cruise Control",
  "Navigation",
  "Bluetooth",
  "USB Charging",
  "Alloy Wheels",
  "Fog Lights",
];

function AddEditCar({ car, onSave, onCancel }) {
  const isEdit = !!car;

  const [form, setForm] = useState({
    make: "",
    model: "",
    year: "",
    price: "",
    km: "",
    fuel: "Petrol",
    transmission: "Manual",
    bodyType: "Sedan",
    color: "",
    owners: "1",
    condition: "Good",
    description: "",
    features: [],
    status: "Draft",
  });

  useEffect(() => {
    if (car) {
      const [make, ...rest] = car.name.split(" ");
      setForm((f) => ({
        ...f,
        make,
        model: rest.join(" "),
        year: String(car.year),
        price: String(car.price),
        km: String(car.km),
        fuel: car.fuel,
        transmission: car.transmission,
        status: car.status,
      }));
    }
  }, [car]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const toggleFeature = (feat) => {
    setForm((f) => ({
      ...f,
      features: f.features.includes(feat)
        ? f.features.filter((x) => x !== feat)
        : [...f.features, feat],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Car ${isEdit ? "updated" : "added"} successfully!`);
    onSave();
  };

  return (
    <div>
      <div className="section-title">
        {isEdit ? "Edit Listing" : "Add New Car"}
      </div>
      <div className="section-subtitle">
        {isEdit
          ? `Editing: ${car.name} ${car.year}`
          : "Fill in the details to list a new car"}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-card">
          {/* Basic Info */}
          <div className="form-section">
            <div className="form-section-title">Basic Information</div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  Make <span>*</span>
                </label>
                <input
                  className="form-input"
                  placeholder="e.g. Toyota"
                  value={form.make}
                  onChange={set("make")}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  Model <span>*</span>
                </label>
                <input
                  className="form-input"
                  placeholder="e.g. Camry"
                  value={form.model}
                  onChange={set("model")}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  Year <span>*</span>
                </label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="2021"
                  min="2000"
                  max="2025"
                  value={form.year}
                  onChange={set("year")}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Body Type</label>
                <select
                  className="form-select"
                  value={form.bodyType}
                  onChange={set("bodyType")}
                >
                  <option>Sedan</option>
                  <option>SUV</option>
                  <option>Hatchback</option>
                  <option>MUV</option>
                  <option>Coupe</option>
                  <option>Convertible</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Color</label>
                <input
                  className="form-input"
                  placeholder="e.g. Pearl White"
                  value={form.color}
                  onChange={set("color")}
                />
              </div>
              <div className="form-group">
                <label className="form-label">No. of Owners</label>
                <select
                  className="form-select"
                  value={form.owners}
                  onChange={set("owners")}
                >
                  <option value="1">1st Owner</option>
                  <option value="2">2nd Owner</option>
                  <option value="3">3rd Owner</option>
                </select>
              </div>
            </div>
          </div>

          {/* Specs */}
          <div className="form-section">
            <div className="form-section-title">Specifications</div>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  Price (₹) <span>*</span>
                </label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="950000"
                  value={form.price}
                  onChange={set("price")}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">
                  KM Driven <span>*</span>
                </label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="25000"
                  value={form.km}
                  onChange={set("km")}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Fuel Type</label>
                <select
                  className="form-select"
                  value={form.fuel}
                  onChange={set("fuel")}
                >
                  <option>Petrol</option>
                  <option>Diesel</option>
                  <option>Electric</option>
                  <option>Hybrid</option>
                  <option>CNG</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Transmission</label>
                <select
                  className="form-select"
                  value={form.transmission}
                  onChange={set("transmission")}
                >
                  <option>Manual</option>
                  <option>Automatic</option>
                  <option>AMT</option>
                  <option>CVT</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Condition</label>
                <select
                  className="form-select"
                  value={form.condition}
                  onChange={set("condition")}
                >
                  <option>Excellent</option>
                  <option>Good</option>
                  <option>Fair</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Listing Status</label>
                <select
                  className="form-select"
                  value={form.status}
                  onChange={set("status")}
                >
                  <option>Draft</option>
                  <option>Live</option>
                  <option>Review</option>
                </select>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="form-section">
            <div className="form-section-title">Features & Extras</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {FEATURES.map((feat) => (
                <label
                  key={feat}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    fontSize: 13,
                    cursor: "pointer",
                    userSelect: "none",
                    background: form.features.includes(feat)
                      ? "var(--primary-muted)"
                      : "var(--surface-2)",
                    border: `1px solid ${
                      form.features.includes(feat)
                        ? "var(--primary)"
                        : "var(--border)"
                    }`,
                    color: form.features.includes(feat)
                      ? "var(--primary)"
                      : "var(--text-secondary)",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    transition: "all 0.15s ease",
                    fontWeight: 500,
                  }}
                >
                  <input
                    type="checkbox"
                    style={{ display: "none" }}
                    checked={form.features.includes(feat)}
                    onChange={() => toggleFeature(feat)}
                  />
                  {form.features.includes(feat) ? "✓ " : ""}
                  {feat}
                </label>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="form-section">
            <div className="form-section-title">Description</div>
            <div className="form-group full">
              <label className="form-label">Car Description</label>
              <textarea
                className="form-textarea"
                placeholder="Describe the car's condition, service history, any modifications, reason for selling…"
                value={form.description}
                onChange={set("description")}
                rows={4}
              />
            </div>
          </div>

          {/* Images */}
          <div className="form-section">
            <div className="form-section-title">Photos</div>
            <div
              className="image-upload-box"
              onClick={() => alert("Image upload integration goes here")}
            >
              <div className="upload-icon">
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="upload-text">Click to upload photos</div>
              <div className="upload-hint">
                PNG, JPG up to 5MB · First image will be the cover photo
              </div>
            </div>
            <div className="image-previews">
              {["🚗", "🏎️", "🚙"].map((e, i) => (
                <div
                  key={i}
                  className={`img-preview ${i === 0 ? "primary" : ""}`}
                >
                  {e}
                  {i === 0 && <div className="img-primary-label">Cover</div>}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <svg
                width="14"
                height="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {isEdit ? "Save Changes" : "Publish Listing"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default AddEditCar;
