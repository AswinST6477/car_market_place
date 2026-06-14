export const BASE_URL =
  process.env.REACT_APP_ENV === "development"
    ? "http://localhost:5000/api/v1"
    : "production url";
