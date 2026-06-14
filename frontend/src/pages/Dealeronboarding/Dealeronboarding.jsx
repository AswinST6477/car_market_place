import React from "react";
import "./Dealeronboarding.css";

const DealerOnboarding = () => {
  return (
    <div className="onboarding-container">
      <div className="onboarding-card">
        <div className="onboarding-icon">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="10" stroke="#3b6ef6" strokeWidth="1.5" />
            <path
              d="M12 7v5l3 3"
              stroke="#3b6ef6"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1>We're Verifying Your Profile</h1>
        <p>
          Thanks for completing your dealer profile. Our team is currently
          reviewing your details to ensure everything meets our standards.
        </p>
        <p className="onboarding-subtext">
          This usually takes 24–48 hours. Once approved, we'll onboard you and
          you'll get full access to your dealer dashboard.
        </p>

        <div className="status-badge">
          <span className="status-dot"></span>
          Verification Pending
        </div>

        <div className="onboarding-footer">
          <p>
            Need help? <a href="/support">Contact Support</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DealerOnboarding;
