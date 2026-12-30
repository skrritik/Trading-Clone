import React from "react";
function Hero() {
  return (
    <div className="container mt-5">
      <div className="text-center my-5 p-5">
        <h3 className="fw-normal mb-2">Charges</h3>
        <p className="text-muted fs-5">List of all charges and Taxes</p>
      </div>
      <div className="pricing_logo  ">
        <div>
          <img src="media\images\pricingEquity.svg" alt="pricing"  ></img>
          <h3>Free equity delivery</h3>
          <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹0 brokerage.</p>
        </div>
        <div>
          <img src="media\images\pricingMF.svg" alt="pricing"  ></img>
          <h3>Intraday and F&O trades</h3>
          <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
        </div>
        <div>
          <img src="media\images\pricing0.svg" alt="pricing"  ></img>
          <h3>Free direct MF</h3>
          <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
