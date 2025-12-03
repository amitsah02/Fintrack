import React from "react";

function Awards() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-6 p-5">
          <img src="media/images/largestBroker.svg" alt="awards" />
        </div>

        <div className="col-6 p-5 mt-5">
          <h1>One of India's Leading Stock Broking Platforms</h1>

          <p className="mb-5">
            More than <strong>2 million Fintrack customers</strong> trade and invest
            daily using our secure and powerful platform — contributing to India's
            growing retail participation in the markets.
          </p>

          <div className="row">
            <div className="col-6">
              <ul>
                <li><p>Futures & Options</p></li>
                <li><p>Commodity Derivatives</p></li>
                <li><p>Currency Derivatives</p></li>
              </ul>
            </div>

            <div className="col-6">
              <ul>
                <li><p>Stocks & IPOs</p></li>
                <li><p>Direct Mutual Funds</p></li>
                <li><p>Bonds & Government Securities</p></li>
              </ul>
            </div>
          </div>

          <img src="media/images/pressLogos.png" style={{ width: "90%" }} alt="press" />
        </div>
      </div>
    </div>
  );
}

export default Awards;
