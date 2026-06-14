import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./DealerProfileUpdate.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { BASE_URL } from "../../constants/constants";

const currentYear = new Date().getFullYear();

const DealerProfileUpdate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    businessName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    website: "",
    establishedYear: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    fetchExistingProfile();
  }, []);

  const fetchExistingProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch(`${BASE_URL}/dealer/profile`, {
        method: "GET",
        headers: {
          Authorization: token,
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const result = await response.json();
        if (result.success && result.data) {
          setFormData({
            businessName: result.data.businessName || "",
            address: result.data.address || "",
            city: result.data.city || "",
            state: result.data.state || "",
            pincode: result.data.pincode || "",
            website: result.data.website || "",
            establishedYear: result.data.establishedYear || "",
          });
        }
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
    } finally {
      setIsFetching(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.businessName.trim())
      newErrors.businessName = "Business name is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.state.trim()) newErrors.state = "State is required";
    if (!formData.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode";
    }
    if (
      formData.website &&
      !/^https?:\/\/[^\s$.?#].[^\s]*$/.test(formData.website)
    ) {
      newErrors.website = "Enter a valid URL (include http:// or https://)";
    }
    if (formData.establishedYear) {
      const year = Number(formData.establishedYear);
      if (year < 1900 || year > currentYear) {
        newErrors.establishedYear = `Year must be between 1900 and ${currentYear}`;
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${BASE_URL}/dealer/profile`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update profile");
      }

      setShowSuccessModal(true);
    } catch (error) {
      setErrors((prev) => ({
        ...prev,
        form: error.message || "Something went wrong. Please try again.",
      }));
    } finally {
      setLoading(false);
    }
  };

  const handleGoToDashboard = () => {
    setShowSuccessModal(false);
    navigate("/dashboard");
  };

  const handleGoToHome = () => {
    setShowSuccessModal(false);
    navigate("/");
  };

  if (isFetching) {
    return (
      <>
        <Header />
        <div className="profile-update-container">
          <div className="loading-spinner">Loading profile...</div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="profile-update-container">
        <div className="profile-update-card">
          <div className="profile-update-header">
            <h1>Complete Your Dealer Profile</h1>
            <p>
              Tell us more about your business so customers can find and trust
              you.
            </p>
          </div>

          {errors.form && (
            <div className="form-error-banner">{errors.form}</div>
          )}

          <form onSubmit={handleSubmit} className="profile-update-form">
            <div className="form-group full-width">
              <label htmlFor="businessName">Business Name *</label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                placeholder="e.g. Sunrise Motors"
                value={formData.businessName}
                onChange={handleChange}
                className={errors.businessName ? "input-error" : ""}
              />
              {errors.businessName && (
                <span className="error-text">{errors.businessName}</span>
              )}
            </div>

            <div className="form-group full-width">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                name="address"
                placeholder="Street, area, landmark"
                rows="3"
                value={formData.address}
                onChange={handleChange}
                className={errors.address ? "input-error" : ""}
              />
              {errors.address && (
                <span className="error-text">{errors.address}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className={errors.city ? "input-error" : ""}
                />
                {errors.city && (
                  <span className="error-text">{errors.city}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="state">State *</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  className={errors.state ? "input-error" : ""}
                />
                {errors.state && (
                  <span className="error-text">{errors.state}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="pincode">Pincode *</label>
                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  placeholder="e.g. 682001"
                  value={formData.pincode}
                  onChange={handleChange}
                  className={errors.pincode ? "input-error" : ""}
                />
                {errors.pincode && (
                  <span className="error-text">{errors.pincode}</span>
                )}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="website">Website (optional)</label>
                <input
                  type="text"
                  id="website"
                  name="website"
                  placeholder="https://yourdealership.com"
                  value={formData.website}
                  onChange={handleChange}
                  className={errors.website ? "input-error" : ""}
                />
                {errors.website && (
                  <span className="error-text">{errors.website}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="establishedYear">
                  Established Year (optional)
                </label>
                <input
                  type="number"
                  id="establishedYear"
                  name="establishedYear"
                  placeholder="e.g. 2010"
                  value={formData.establishedYear}
                  onChange={handleChange}
                  className={errors.establishedYear ? "input-error" : ""}
                />
                {errors.establishedYear && (
                  <span className="error-text">{errors.establishedYear}</span>
                )}
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Saving..." : "Save & Continue"}
            </button>
          </form>
        </div>
      </div>

      {showSuccessModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowSuccessModal(false)}
        >
          <div className="success-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h2>Profile Updated Successfully!</h2>
            <p>
              Your dealer profile has been saved. Where would you like to go?
            </p>
            <div className="modal-buttons">
              <button
                className="modal-btn dashboard-btn"
                onClick={handleGoToDashboard}
              >
                Go to Dashboard
              </button>
              <button className="modal-btn home-btn" onClick={handleGoToHome}>
                Go to Home
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default DealerProfileUpdate;
