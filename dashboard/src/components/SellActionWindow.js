import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import API_BASE_URL from "../config";
import { useAuth } from "../data/hooks/useAuth";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const SellActionWindow = ({ uid, stock }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);
  const [totalCost, setTotalCost] = useState(0.0);
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { closeSellWindow, addOrder } = useContext(GeneralContext);

  // Auto-fill price from stock data
  useEffect(() => {
    if (stock && stock.price) {
      setStockPrice(stock.price);
    }
  }, [stock]);

  // Calculate total proceeds
  useEffect(() => {
    const total = parseFloat(stockQuantity) * parseFloat(stockPrice);
    setTotalCost(isNaN(total) ? 0 : total);
  }, [stockQuantity, stockPrice]);

  const handleSellClick = async () => {
    if (!user || !user.name) {
      alert("User not logged in. Please log in first.");
      return;
    }

    if (!stockQuantity || !stockPrice || stockQuantity <= 0 || stockPrice <= 0) {
      alert("Please enter valid quantity and price.");
      return;
    }

    setIsLoading(true);
    try {
      console.log("Placing SELL order:", {
        userId: user.name,
        stockName: uid,
        qty: parseInt(stockQuantity),
        price: parseFloat(stockPrice),
        mode: "SELL",
      });

      const response = await axios.post(`${API_BASE_URL}/newOrder`, {
        userId: user.name,
        stockName: uid,
        qty: parseInt(stockQuantity),
        price: parseFloat(stockPrice),
        mode: "SELL",
      });

      console.log("Sell order response:", response.data);

      if (response.data.order) {
        addOrder(response.data.order);
        alert(`Sell order placed successfully! ${stockQuantity} ${uid} @ ₹${stockPrice}`);
      }

      closeSellWindow();
    } catch (error) {
      console.error("Failed to place sell order:", error);
      alert(error.response?.data?.message || "Failed to place sell order. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelClick = () => {
    closeSellWindow();
  };

  return (
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price (₹)</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
              placeholder="Enter price"
            />
          </fieldset>
        </div>
        <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#f9f9f9", borderRadius: "4px" }}>
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
            <strong>Total Proceeds:</strong> ₹{totalCost.toFixed(2)}
          </div>
          <div style={{ fontSize: "13px", color: "#999" }}>
            Current Stock Price: ₹{stock?.price || 0}
          </div>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <Link className="btn btn-red" onClick={handleSellClick} style={{ opacity: isLoading ? 0.6 : 1, pointerEvents: isLoading ? "none" : "auto" }}>
            {isLoading ? "Processing..." : "Sell"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick} style={{ pointerEvents: isLoading ? "none" : "auto" }}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SellActionWindow;
