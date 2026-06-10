import React from "react";

const Icon = ({ name }) => {
  const icons = {
    analytics: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
    inventory: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    add: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v8M8 12h8" />
      </svg>
    ),
    profile: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    home: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    logout: (
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
        <polyline points="16 17 21 12 16 7" />
        <line x1="21" y1="12" x2="9" y2="12" />
      </svg>
    ),
  };
  return <span className="nav-icon">{icons[name]}</span>;
};

function Sidebar({
  activeView,
  setActiveView,
  views,
  sidebarOpen,
  setSidebarOpen,
}) {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">DC</div>
        <div>
          <div className="logo-name">DriveCo</div>
          <div className="logo-sub">Dealer Portal</div>
        </div>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Overview</div>
        <button
          className={`sidebar-nav-item ${
            activeView === views.ANALYTICS ? "active" : ""
          }`}
          onClick={() => setActiveView(views.ANALYTICS)}
        >
          <Icon name="analytics" />
          <span className="nav-label">Analytics</span>
        </button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Listings</div>
        <button
          className={`sidebar-nav-item ${
            activeView === views.INVENTORY ? "active" : ""
          }`}
          onClick={() => setActiveView(views.INVENTORY)}
        >
          <Icon name="inventory" />
          <span className="nav-label">Car Inventory</span>
        </button>
        <button
          className={`sidebar-nav-item ${
            activeView === views.ADD_CAR ? "active" : ""
          }`}
          onClick={() => setActiveView(views.ADD_CAR)}
        >
          <Icon name="add" />
          <span className="nav-label">Add New Car</span>
        </button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-label">Account</div>
        <button
          className={`sidebar-nav-item ${
            activeView === views.PROFILE ? "active" : ""
          }`}
          onClick={() => setActiveView(views.PROFILE)}
        >
          <Icon name="profile" />
          <span className="nav-label">My Profile</span>
        </button>
        <a
          href="/"
          className="sidebar-nav-item"
          style={{ textDecoration: "none" }}
        >
          <Icon name="home" />
          <span className="nav-label">Go to Website</span>
        </a>
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-nav-item">
          <Icon name="logout" />
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
