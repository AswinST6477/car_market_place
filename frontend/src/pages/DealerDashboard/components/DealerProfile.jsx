import React, { useState } from "react";

function DealerProfile() {
  const [tab, setTab] = useState("info");
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: "John D'Souza",
    businessName: "DriveCo Motors",
    phone: "+91 98765 43210",
    email: "john@drivecomottors.com",
    city: "Mumbai",
    state: "Maharashtra",
    address: "Plot 14, Andheri West, Mumbai - 400053",
    gst: "27AADCS1234A1Z5",
    bio: "Trusted pre-owned car dealer with 12+ years in the industry. We offer quality certified vehicles with complete service history.",
    website: "https://drivecomottors.com",
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div>
      <div className="section-title">Dealer Profile</div>
      <div className="section-subtitle">
        Manage your public listing profile and account settings
      </div>

      <div className="profile-layout">
        {/* Left Card */}
        <div className="profile-card">
          <div className="profile-hero">
            <div className="profile-avatar">JD</div>
            <div className="profile-name">{form.businessName}</div>
            <div className="profile-role">Verified Dealer</div>
          </div>
          <div className="profile-stats">
            <div className="profile-stat">
              <div className="profile-stat-value">109</div>
              <div className="profile-stat-label">Sold</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-value">24</div>
              <div className="profile-stat-label">Listed</div>
            </div>
            <div className="profile-stat">
              <div className="profile-stat-value">4.8</div>
              <div className="profile-stat-label">Rating</div>
            </div>
          </div>
          <div className="profile-links">
            {[
              { id: "info", label: "Business Info", icon: "🏢" },
              { id: "contact", label: "Contact Details", icon: "📞" },
              { id: "security", label: "Password & Security", icon: "🔐" },
              { id: "notifications", label: "Notifications", icon: "🔔" },
            ].map((item) => (
              <button
                key={item.id}
                className={`profile-link-btn ${
                  tab === item.id ? "active" : ""
                }`}
                onClick={() => setTab(item.id)}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Form */}
        <form onSubmit={handleSave}>
          {tab === "info" && (
            <div className="form-card">
              <div className="form-section">
                <div className="form-section-title">Business Information</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Your Name</label>
                    <input
                      className="form-input"
                      value={form.name}
                      onChange={set("name")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">
                      Business / Showroom Name
                    </label>
                    <input
                      className="form-input"
                      value={form.businessName}
                      onChange={set("businessName")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      className="form-input"
                      value={form.city}
                      onChange={set("city")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <select
                      className="form-select"
                      value={form.state}
                      onChange={set("state")}
                    >
                      {[
                        "Maharashtra",
                        "Delhi",
                        "Karnataka",
                        "Tamil Nadu",
                        "Gujarat",
                        "Rajasthan",
                        "Kerala",
                      ].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group full">
                    <label className="form-label">Full Address</label>
                    <input
                      className="form-input"
                      value={form.address}
                      onChange={set("address")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">GST Number</label>
                    <input
                      className="form-input"
                      value={form.gst}
                      onChange={set("gst")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Website</label>
                    <input
                      className="form-input"
                      type="url"
                      value={form.website}
                      onChange={set("website")}
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label">Dealership Bio</label>
                    <textarea
                      className="form-textarea"
                      rows={3}
                      value={form.bio}
                      onChange={set("bio")}
                    />
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {saved ? "✓ Saved!" : "Save Changes"}
                </button>
              </div>
            </div>
          )}

          {tab === "contact" && (
            <div className="form-card">
              <div className="form-section">
                <div className="form-section-title">Contact Details</div>
                <div className="form-grid">
                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      className="form-input"
                      type="tel"
                      value={form.phone}
                      onChange={set("phone")}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      className="form-input"
                      type="email"
                      value={form.email}
                      onChange={set("email")}
                    />
                  </div>
                  <div className="form-group full">
                    <label className="form-label">WhatsApp Number</label>
                    <input
                      className="form-input"
                      type="tel"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {saved ? "✓ Saved!" : "Save Changes"}
                </button>
              </div>
            </div>
          )}

          {tab === "security" && (
            <div className="form-card">
              <div className="form-section">
                <div className="form-section-title">Change Password</div>
                <div className="form-grid">
                  <div className="form-group full">
                    <label className="form-label">Current Password</label>
                    <input
                      className="form-input"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">New Password</label>
                    <input
                      className="form-input"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Confirm New Password</label>
                    <input
                      className="form-input"
                      type="password"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  Update Password
                </button>
              </div>
            </div>
          )}

          {tab === "notifications" && (
            <div className="form-card">
              <div className="form-section">
                <div className="form-section-title">
                  Notification Preferences
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 16 }}
                >
                  {[
                    {
                      label: "New enquiry on your listing",
                      sub: "Get notified when a buyer enquires",
                      key: "enquiry",
                    },
                    {
                      label: "Listing approved / rejected",
                      sub: "Admin review status updates",
                      key: "listing",
                    },
                    {
                      label: "Price drop alerts",
                      sub: "Competing listings drop below your price",
                      key: "price",
                    },
                    {
                      label: "Chat messages",
                      sub: "In-app buyer messages",
                      key: "chat",
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            color: "var(--text-primary)",
                          }}
                        >
                          {item.label}
                        </div>
                        <div
                          style={{
                            fontSize: 12,
                            color: "var(--text-muted)",
                            marginTop: 2,
                          }}
                        >
                          {item.sub}
                        </div>
                      </div>
                      <label
                        style={{
                          display: "flex",
                          alignItems: "center",
                          cursor: "pointer",
                        }}
                      >
                        <input
                          type="checkbox"
                          defaultChecked
                          style={{
                            width: 36,
                            height: 20,
                            accentColor: "var(--primary)",
                            cursor: "pointer",
                          }}
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  {saved ? "✓ Saved!" : "Save Preferences"}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default DealerProfile;
