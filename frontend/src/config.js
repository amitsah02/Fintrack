// API Configuration
const getApiConfig = () => {
  const hostname = window.location.hostname;
  
  console.log("Current hostname:", hostname);
  
  // Determine which environment we're in
  if (hostname.includes("onrender.com")) {
    // Production environment on Render
    const config = {
      apiBaseUrl: "https://fintrack-lgr9.onrender.com", // Your backend URL
      dashboardUrl: "https://fintrack-dashboard-lcfc.onrender.com", // Your dashboard URL
      frontendUrl: "https://fintrack-financial-trading.onrender.com", // Your frontend URL
      environment: "production",
    };
    console.log("Production config:", config);
    return config;
  } else if (hostname === "localhost" || hostname === "127.0.0.1") {
    // Local development
    const config = {
      apiBaseUrl: "http://localhost:3002",
      dashboardUrl: "http://localhost:3000",
      frontendUrl: "http://localhost:3000", // Frontend for local dev
      environment: "development",
    };
    console.log("Development config:", config);
    return config;
  } else {
    // Fallback - assume same origin with different port
    const config = {
      apiBaseUrl: `${window.location.protocol}//${hostname}:3002`,
      dashboardUrl: `${window.location.protocol}//${hostname}:3000`,
      frontendUrl: `${window.location.protocol}//${hostname}:3000`,
      environment: "unknown",
    };
    console.log("Fallback config:", config);
    return config;
  }
};

export default getApiConfig;
