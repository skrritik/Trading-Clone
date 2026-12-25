import React from "react";
function Pricing() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col-5  ">
          <h1 className="mb-5 fs-2">Unbeatable Pricing</h1>
          <p className="text-muted">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges
          </p>
          <a href="www.google.co.in" style={{ textDecoration: "none" }}>
            See pricing{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
        <div className="col-1"></div>
        <div className="col-6">
          <div className="row">
            <div className="col text-center border p-4">
              <h2 className="mb-4">&#8377;0</h2>
              <p className="text-muted">
                Free equity delivery and direct mutual funds
              </p>
            </div>
            <div className="col text-center border p-4">
              <h2 className="mb-4 ">&#8377; 20</h2>
              <p className="text-muted">Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
