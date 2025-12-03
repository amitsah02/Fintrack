import React from "react";

function Hero() {
  return (
    <div className="container">
      {/* Heading */}
      <div className="row p-5 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Free equity investments & flat ₹20 intraday and F&O orders — simple & transparent pricing
        </h3>
      </div>

      {/* Price Cards */}
      <div className="row p-5 mt-5 text-center">

        {/* Card 1 */}
        <div className="col-4 p-4">
          <img src="media/images/pricingEquity.svg" alt="Equity Delivery" />
          <h1 className="fs-3 mt-4">Free Equity Delivery</h1>
          <p className="text-muted">
            Invest in equity delivery across NSE & BSE at *zero* brokerage.
            No hidden charges — ₹0 forever.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-4 p-4">
          <img src="media/images/intradayTrades.svg" alt="Intraday & F&O" />
          <h1 className="fs-3 mt-4">Intraday & F&O at ₹20</h1>
          <p className="text-muted">
            Flat ₹20 or 0.03% per executed order — whichever is lower —
            across equity, commodity, currency & F&O trades.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-4 p-4">
          <img src="media/images/pricingMF.svg" alt="Mutual Funds" />
          <h1 className="fs-3 mt-4">Free Direct Mutual Funds</h1>
          <p className="text-muted">
            Invest in direct mutual funds with zero commissions and zero DP charges.
            Maximize your returns with Fintrack.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
