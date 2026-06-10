import React, { useState } from "react";
import "./DealerDashboard.css";
import Sidebar from "./components/Sidebar";
import Analytics from "./components/Analytics";
import CarInventory from "./components/CarInventory";
import AddEditCar from "./components/AddEditCar";
import DealerProfile from "./components/DealerProfile";

const VIEWS = {
  ANALYTICS: "analytics",
  INVENTORY: "inventory",
  ADD_CAR: "add_car",
  EDIT_CAR: "edit_car",
  PROFILE: "profile",
};

function DealerDashboard() {
  const [activeView, setActiveView] = useState(VIEWS.ANALYTICS);
  const [editingCar, setEditingCar] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleEditCar = (car) => {
    setEditingCar(car);
    setActiveView(VIEWS.EDIT_CAR);
  };

  const handleAddCar = () => {
    setEditingCar(null);
    setActiveView(VIEWS.ADD_CAR);
  };

  const handleSaveCar = () => {
    setActiveView(VIEWS.INVENTORY);
    setEditingCar(null);
  };

  const renderView = () => {
    switch (activeView) {
      case VIEWS.ANALYTICS:
        return <Analytics />;
      case VIEWS.INVENTORY:
        return <CarInventory onEdit={handleEditCar} onAdd={handleAddCar} />;
      case VIEWS.ADD_CAR:
        return (
          <AddEditCar
            car={null}
            onSave={handleSaveCar}
            onCancel={() => setActiveView(VIEWS.INVENTORY)}
          />
        );
      case VIEWS.EDIT_CAR:
        return (
          <AddEditCar
            car={editingCar}
            onSave={handleSaveCar}
            onCancel={() => setActiveView(VIEWS.INVENTORY)}
          />
        );
      case VIEWS.PROFILE:
        return <DealerProfile />;
      default:
        return <Analytics />;
    }
  };

  const viewTitles = {
    [VIEWS.ANALYTICS]: "Analytics Overview",
    [VIEWS.INVENTORY]: "Car Inventory",
    [VIEWS.ADD_CAR]: "Add New Car",
    [VIEWS.EDIT_CAR]: "Edit Car",
    [VIEWS.PROFILE]: "Dealer Profile",
  };

  return (
    <div
      className={`dashboard-root ${
        sidebarOpen ? "sidebar-expanded" : "sidebar-collapsed"
      }`}
    >
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        views={VIEWS}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <div className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <button
              className="hamburger"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <span />
              <span />
              <span />
            </button>
            <div className="header-breadcrumb">
              <span className="breadcrumb-root">Dashboard</span>
              <span className="breadcrumb-sep">›</span>
              <span className="breadcrumb-current">
                {viewTitles[activeView]}
              </span>
            </div>
          </div>
          <div className="header-right">
            <div className="header-notif">
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="notif-badge">3</span>
            </div>
            <button
              className="header-avatar"
              onClick={() => setActiveView(VIEWS.PROFILE)}
            >
              <span>JD</span>
            </button>
          </div>
        </header>
        <div className="dashboard-content">{renderView()}</div>
      </div>
    </div>
  );
}

export default DealerDashboard;
