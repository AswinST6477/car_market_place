import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignInPage.css";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { completeGoogleAuth } from "../../services/auth.service";
import { auth } from "../../config/firebase";
import { userMappings } from "../../constants/userMappings";

const GoogleIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const CarIllustration = () => (
  <svg
    viewBox="0 0 420 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hero-car-svg"
  >
    <ellipse cx="210" cy="195" rx="180" ry="12" fill="#C0392B" opacity="0.12" />
    <rect x="60" y="120" width="300" height="68" rx="12" fill="#1a1a2e" />
    <path
      d="M100 120 C110 82 140 68 180 65 L240 65 C280 68 310 82 320 120Z"
      fill="#242442"
    />
    <rect
      x="110"
      y="70"
      width="56"
      height="42"
      rx="6"
      fill="#3b82f6"
      opacity="0.7"
    />
    <rect
      x="174"
      y="70"
      width="72"
      height="42"
      rx="6"
      fill="#3b82f6"
      opacity="0.7"
    />
    <rect
      x="254"
      y="76"
      width="52"
      height="36"
      rx="6"
      fill="#3b82f6"
      opacity="0.55"
    />
    <rect
      x="62"
      y="144"
      width="296"
      height="8"
      rx="2"
      fill="#C0392B"
      opacity="0.85"
    />
    <circle cx="118" cy="188" r="26" fill="#111" />
    <circle cx="118" cy="188" r="18" fill="#2a2a2a" />
    <circle cx="118" cy="188" r="8" fill="#444" />
    <circle cx="302" cy="188" r="26" fill="#111" />
    <circle cx="302" cy="188" r="18" fill="#2a2a2a" />
    <circle cx="302" cy="188" r="8" fill="#444" />
    <rect
      x="58"
      y="148"
      width="22"
      height="12"
      rx="4"
      fill="#fef08a"
      opacity="0.9"
    />
    <rect
      x="340"
      y="148"
      width="22"
      height="12"
      rx="4"
      fill="#fca5a5"
      opacity="0.8"
    />
    <path
      d="M144 120 L150 90 L270 90 L276 120Z"
      fill="#ffffff"
      opacity="0.04"
    />
  </svg>
);

function SignInPage() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();
      const authData = await completeGoogleAuth({
        idToken,
        userType: "customer",
      });

      const userData = authData?.data?.user;

      if (userData) {
        if (userData?.userTypeId === userMappings.DEALER.id) {
          navigate("/dealer/profile");
        } else {
          navigate("/");
        }
      }
    } catch (err) {
      console.error("Google sign-in failed", err);
    }
  };

  return (
    <div className="signin-root">
      {/* Left panel */}
      <div className="signin-left">
        <div className="signin-left-inner">
          <a href="/" className="signin-logo">
            <span className="signin-logo-mark">DC</span>
            <span className="signin-logo-name">DriveCo</span>
          </a>

          <div className="signin-hero-text">
            <p className="signin-eyebrow">
              India's trusted used car marketplace
            </p>
            <h1 className="signin-headline">
              Find your next <br />
              <em>perfect drive.</em>
            </h1>
            <p className="signin-sub">
              Thousands of verified cars. Zero compromises.
            </p>
          </div>

          <CarIllustration />

          <div className="signin-trust-row">
            <div className="trust-item">
              <span className="trust-value">12k+</span>
              <span className="trust-label">Cars listed</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <span className="trust-value">4.8★</span>
              <span className="trust-label">Avg. rating</span>
            </div>
            <div className="trust-divider" />
            <div className="trust-item">
              <span className="trust-value">900+</span>
              <span className="trust-label">Dealers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="signin-right">
        <div className="signin-form-wrap">
          <div className="signin-form-header">
            <h2 className="signin-form-title">Welcome back</h2>
            <p className="signin-form-sub">
              Choose how you're signing in today
            </p>
          </div>

          {/* Role selector */}
          <div className="role-grid">
            <button
              className={`role-card ${role === "customer" ? "selected" : ""}`}
              onClick={() => setRole("customer")}
              type="button"
            >
              <div className="role-icon-wrap customer">
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className="role-text">
                <span className="role-title">I'm a buyer</span>
                <span className="role-desc">Browse & buy cars</span>
              </div>
              <div className="role-check">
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
              </div>
            </button>

            <button
              className={`role-card ${role === "dealer" ? "selected" : ""}`}
              onClick={() => setRole("dealer")}
              type="button"
            >
              <div className="role-icon-wrap dealer">
                <svg
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  <line x1="12" y1="12" x2="12" y2="16" />
                  <line x1="10" y1="14" x2="14" y2="14" />
                </svg>
              </div>
              <div className="role-text">
                <span className="role-title">I'm a dealer</span>
                <span className="role-desc">Manage listings & sales</span>
              </div>
              <div className="role-check">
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
              </div>
            </button>
          </div>

          {/* Google button */}
          <button
            className={`google-btn ${role ? "active" : "disabled"}`}
            onClick={handleGoogleSignIn}
            disabled={!role}
          >
            <GoogleIcon />
            <span>
              {role
                ? `Continue as ${
                    role === "customer" ? "buyer" : "dealer"
                  } with Google`
                : "Select a role to continue"}
            </span>
          </button>

          {role && (
            <p className="signin-role-hint">
              {role === "dealer"
                ? "You'll be taken to your dealer dashboard after sign-in."
                : "You'll be redirected to your personalized feed after sign-in."}
            </p>
          )}

          <div className="signin-divider">
            <span>or</span>
          </div>

          <p className="signin-alt">
            New to DriveCo?{" "}
            <a href="/register" className="signin-link">
              Create a free account
            </a>
          </p>

          <p className="signin-terms">
            By continuing, you agree to our{" "}
            <a href="/terms" className="signin-link-muted">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="/privacy" className="signin-link-muted">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignInPage;
