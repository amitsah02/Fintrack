import React, { useContext } from "react";
import { Close } from "@mui/icons-material";
import GeneralContext from "./GeneralContext";
import "./BuyActionWindow.css";

const Analytics = ({ stock }) => {
  const { closeAnalytics } = useContext(GeneralContext);

  if (!stock) return null;

  return (
    <div className="container" id="analytics-window" draggable="true" style={{ minWidth: "400px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h2 style={{ margin: 0 }}>{stock.name}</h2>
        <Close 
          onClick={closeAnalytics} 
          style={{ cursor: "pointer", fontSize: "24px" }}
        />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "20px" }}>
        <div style={{ padding: "15px", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
          <div style={{ fontSize: "12px", color: "#999", marginBottom: "5px" }}>Current Price</div>
          <div style={{ fontSize: "24px", fontWeight: "bold", color: "#333" }}>
            ₹{stock.price?.toFixed(2) || 0}
          </div>
        </div>

        <div style={{ padding: "15px", backgroundColor: "#f9f9f9", borderRadius: "8px" }}>
          <div style={{ fontSize: "12px", color: "#999", marginBottom: "5px" }}>Daily Change</div>
          <div style={{
            fontSize: "24px",
            fontWeight: "bold",
            color: stock.isDown ? "#d73000" : "#00a100",
          }}>
            {stock.percent}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ marginBottom: "10px", fontSize: "14px", fontWeight: "600" }}>Stock Summary</h3>
        <div style={{
          padding: "15px",
          backgroundColor: "#f5f5f5",
          borderRadius: "8px",
          fontSize: "13px",
          lineHeight: "1.8",
          color: "#555",
        }}>
          <div style={{ marginBottom: "8px" }}>
            <strong>Ticker:</strong> {stock.name}
          </div>
          <div style={{ marginBottom: "8px" }}>
            <strong>Status:</strong> <span style={{
              color: stock.isDown ? "#d73000" : "#00a100",
              fontWeight: "bold",
            }}>
              {stock.isDown ? "📉 Down" : "📈 Up"}
            </span>
          </div>
          <div style={{ marginBottom: "8px" }}>
            <strong>Daily Change:</strong> {stock.percent}
          </div>
          <div>
            <strong>Market Price:</strong> ₹{stock.price?.toFixed(2) || 0}
          </div>
        </div>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ marginBottom: "10px", fontSize: "14px", fontWeight: "600" }}>Trading Tips</h3>
        <div style={{
          padding: "15px",
          backgroundColor: "#e3f2fd",
          borderRadius: "8px",
          fontSize: "13px",
          color: "#1565c0",
          lineHeight: "1.6",
        }}>
          <div>• Monitor price trends before trading</div>
          <div>• Set stop-loss orders to limit risk</div>
          <div>• Consider daily volatility indicators</div>
          <div>• Use limit orders for better execution</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={closeAnalytics}
          style={{
            flex: 1,
            padding: "12px",
            backgroundColor: "#f0f0f0",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "14px",
          }}
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Analytics;
