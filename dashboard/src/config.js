const defaultApiUrl = window.location.hostname.endsWith(".onrender.com")
  ? "https://fintrack-lgr9.onrender.com"
  : "http://localhost:3002";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || defaultApiUrl;

export default API_BASE_URL;
