import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../data/hooks/useAuth";
import GeneralContext from "./GeneralContext";

const Orders = () => {
  const { user } = useAuth();
  const { orders, fetchOrders } = useContext(GeneralContext);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user && user.name) {
      console.log("Orders component - User found:", user.name);
      loadOrders();
    } else {
      console.log("Orders component - No user found");
    }
  }, [user]);

  const loadOrders = async () => {
    setIsLoading(true);
    setError(null);
    try {
      console.log("Loading orders for user:", user?.name);
      await fetchOrders(user.name);
    } catch (err) {
      console.error("Error loading orders:", err);
      setError("Failed to load orders");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    loadOrders();
  };

  return (
    <div className="orders">
      {isLoading && <div style={{ padding: "20px", textAlign: "center" }}>Loading orders...</div>}
      
      {error && <div style={{ padding: "20px", textAlign: "center", color: "red" }}>{error}</div>}
      
      {!isLoading && orders && orders.length > 0 ? (
        <div className="orders-list">
          <div style={{ marginBottom: "15px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3>Your Orders ({orders.length})</h3>
            <button onClick={handleRefresh} style={{ padding: "8px 15px", cursor: "pointer" }}>
              Refresh
            </button>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #ddd" }}>
                <th style={{ padding: "10px", textAlign: "left" }}>Stock</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Type</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Quantity</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Price</th>
                <th style={{ padding: "10px", textAlign: "left" }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #eee" }}>
                  <td style={{ padding: "10px" }}>{order.stockName || order.name}</td>
                  <td style={{ padding: "10px" }} className={order.mode === "BUY" ? "buy" : "sell"}>
                    <span style={{ 
                      fontWeight: "bold", 
                      color: order.mode === "BUY" ? "green" : "red" 
                    }}>
                      {order.mode}
                    </span>
                  </td>
                  <td style={{ padding: "10px" }}>{order.qty}</td>
                  <td style={{ padding: "10px" }}>₹{parseFloat(order.price).toFixed(2)}</td>
                  <td style={{ padding: "10px" }}>₹{(order.qty * order.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !isLoading && (
          <div className="no-orders">
            <p>You haven't placed any orders today</p>
            <Link to={"/"} className="btn">
              Get started
            </Link>
            <button onClick={handleRefresh} style={{ marginTop: "10px", padding: "8px 15px", cursor: "pointer" }}>
              Refresh
            </button>
          </div>
        )
      )}
    </div>
  );
};

export default Orders;
