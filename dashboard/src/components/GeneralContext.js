import React, { useState } from "react";
import axios from "axios";

import API_BASE_URL from "../config";
import BuyActionWindow from "./BuyActionWindow";
import SellActionWindow from "./SellActionWindow";
import Analytics from "./Analytics";

const GeneralContext = React.createContext({
  openBuyWindow: (uid, stock) => {},
  closeBuyWindow: () => {},
  openSellWindow: (uid, stock) => {},
  closeSellWindow: () => {},
  openAnalytics: (stock) => {},
  closeAnalytics: () => {},
  orders: [],
  fetchOrders: (userId) => {},
  addOrder: (order) => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [selectedStock, setSelectedStock] = useState(null);
  const [orders, setOrders] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");

  const handleOpenBuyWindow = (uid, stock) => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setSelectedStock(stock);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
    setSelectedStock(null);
  };

  const handleOpenSellWindow = (uid, stock) => {
    setIsSellWindowOpen(true);
    setSelectedStockUID(uid);
    setSelectedStock(stock);
  };

  const handleCloseSellWindow = () => {
    setIsSellWindowOpen(false);
    setSelectedStockUID("");
    setSelectedStock(null);
  };

  const handleOpenAnalytics = (stock) => {
    setIsAnalyticsOpen(true);
    setSelectedStock(stock);
  };

  const handleCloseAnalytics = () => {
    setIsAnalyticsOpen(false);
    setSelectedStock(null);
  };

  const fetchOrders = async (userId) => {
    try {
      if (!userId) {
        console.log("No userId provided");
        return;
      }
      
      console.log("Fetching orders for userId:", userId);
      setCurrentUserId(userId);
      
      const response = await axios.get(`${API_BASE_URL}/allOrders`, {
        params: { userId },
      });
      console.log("Orders fetched from API:", response.data);
      
      setOrders(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      setOrders([]);
    }
  };

  const addOrder = (newOrder) => {
    console.log("Adding order to context:", newOrder);
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    
    // Auto-refresh after a short delay to sync with backend
    setTimeout(() => {
      if (currentUserId) {
        fetchOrders(currentUserId);
      }
    }, 500);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        openSellWindow: handleOpenSellWindow,
        closeSellWindow: handleCloseSellWindow,
        openAnalytics: handleOpenAnalytics,
        closeAnalytics: handleCloseAnalytics,
        orders,
        fetchOrders,
        addOrder,
        selectedStock,
      }}
    >
      {props.children}
      {isBuyWindowOpen && <BuyActionWindow uid={selectedStockUID} stock={selectedStock} />}
      {isSellWindowOpen && <SellActionWindow uid={selectedStockUID} stock={selectedStock} />}
      {isAnalyticsOpen && <Analytics stock={selectedStock} />}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
