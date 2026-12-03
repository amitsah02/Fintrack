const { hostname, protocol, port } = window.location;
const isRender = hostname.endsWith(".onrender.com");

const defaultApiUrl = isRender
  ? "https://fintrack-lgr9.onrender.com"
  : "http://localhost:3002";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || defaultApiUrl;

const frontendPort = port === "3000" ? "3001" : "3000";
const defaultFrontendUrl = isRender
  ? "https://fintrack-financial-trading.onrender.com"
  : `${protocol}//${hostname}:${frontendPort}`;

export const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL || defaultFrontendUrl;

export default API_BASE_URL;
