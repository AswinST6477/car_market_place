import React from "react";

const monthlyData = [
  { month: "Jan", sales: 4 },
  { month: "Feb", sales: 7 },
  { month: "Mar", sales: 5 },
  { month: "Apr", sales: 9 },
  { month: "May", sales: 6 },
  { month: "Jun", sales: 11 },
  { month: "Jul", sales: 8 },
  { month: "Aug", sales: 13 },
  { month: "Sep", sales: 10 },
  { month: "Oct", sales: 15 },
  { month: "Nov", sales: 12 },
  { month: "Dec", sales: 9 },
];

const maxSales = Math.max(...monthlyData.map((d) => d.sales));

const fuelData = [
  { label: "Petrol", pct: 44, color: "#C0392B" },
  { label: "Diesel", pct: 28, color: "#1a1a2e" },
  { label: "Electric", pct: 16, color: "#10b981" },
  { label: "Hybrid", pct: 12, color: "#f59e0b" },
];

const recentActivity = [
  {
    emoji: "🚗",
    car: "Toyota Camry 2020",
    meta: "Listed 2 hours ago",
    status: "Live",
    statusClass: "badge-green",
  },
  {
    emoji: "🏎️",
    car: "Honda Civic 2019",
    meta: "Enquiry received",
    status: "Pending",
    statusClass: "badge-amber",
  },
  {
    emoji: "🚙",
    car: "Maruti Swift 2021",
    meta: "Sold yesterday",
    status: "Sold",
    statusClass: "badge-red",
  },
  {
    emoji: "🚕",
    car: "Hyundai i20 2022",
    meta: "Price updated",
    status: "Live",
    statusClass: "badge-green",
  },
  {
    emoji: "🚐",
    car: "Mahindra XUV 2020",
    meta: "New enquiry",
    status: "Review",
    statusClass: "badge-blue",
  },
];

function DonutChart({ data }) {
  const size = 120;
  const r = 44;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  const segments = data.map((d) => {
    const dash = (d.pct / 100) * circumference;
    const gap = circumference - dash;
    const seg = { ...d, dash, gap, offset };
    offset += dash;
    return seg;
  });

  return (
    <div className="donut-wrap">
      <svg
        width={size}
        height={size}
        className="donut-svg"
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke="#f0f1f5"
          strokeWidth="16"
        />
        {segments.map((s) => (
          <circle
            key={s.label}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={s.color}
            strokeWidth="16"
            strokeDasharray={`${s.dash} ${s.gap}`}
            strokeDashoffset={-s.offset}
            strokeLinecap="butt"
            style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
          />
        ))}
        <text
          x={cx}
          y={cy - 5}
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="#1a1d2e"
        >
          109
        </text>
        <text
          x={cx}
          y={cy + 12}
          textAnchor="middle"
          fontSize="9"
          fill="#9ca3af"
        >
          TOTAL
        </text>
      </svg>
      <div className="donut-legend">
        {data.map((d) => (
          <div className="legend-item" key={d.label}>
            <span className="legend-label">
              <span className="legend-dot" style={{ background: d.color }} />
              {d.label}
            </span>
            <span className="legend-pct">{d.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  return (
    <div>
      <div className="section-title">Analytics Overview</div>
      <div className="section-subtitle">
        Your dealership performance at a glance
      </div>

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Active Listings</span>
            <div className="stat-icon red">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M19 11H5m14 0-4-4m4 4-4 4" />
              </svg>
            </div>
          </div>
          <div className="stat-value">24</div>
          <div className="stat-change up">↑ 3 this week</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Cars Sold</span>
            <div className="stat-icon green">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
          </div>
          <div className="stat-value">109</div>
          <div className="stat-change up">↑ 12% vs last month</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Total Revenue</span>
            <div className="stat-icon blue">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 1 0 0 7h5a3.5 3.5 0 1 1 0 7H6" />
              </svg>
            </div>
          </div>
          <div className="stat-value">₹2.4Cr</div>
          <div className="stat-change up">↑ 8.3% this quarter</div>
        </div>

        <div className="stat-card">
          <div className="stat-card-header">
            <span className="stat-label">Enquiries</span>
            <div className="stat-icon amber">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
          </div>
          <div className="stat-value">38</div>
          <div className="stat-change down">↓ 4 unread</div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-card-title">Monthly Sales</div>
          <div className="chart-card-sub">Cars sold per month this year</div>
          <div className="bar-chart">
            {monthlyData.map((d) => (
              <div className="bar-col" key={d.month}>
                <span className="bar-val">{d.sales}</span>
                <div
                  className="bar"
                  style={{ height: `${(d.sales / maxSales) * 100}%` }}
                  title={`${d.month}: ${d.sales} cars`}
                />
                <span className="bar-month">{d.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-card-title">Fuel Type Split</div>
          <div className="chart-card-sub">All-time inventory breakdown</div>
          <DonutChart data={fuelData} />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="activity-card">
        <div className="activity-header">
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Recent Activity</div>
            <div
              style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}
            >
              Latest listing changes & enquiries
            </div>
          </div>
          <button className="link-text">View all</button>
        </div>
        {recentActivity.map((item, i) => (
          <div className="activity-row" key={i}>
            <div className="activity-thumb">{item.emoji}</div>
            <div className="activity-info">
              <div className="activity-title">{item.car}</div>
              <div className="activity-meta">{item.meta}</div>
            </div>
            <span className={`badge ${item.statusClass}`}>{item.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Analytics;
