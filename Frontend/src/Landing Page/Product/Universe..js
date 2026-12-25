import React from "react";
import "../../index.css";
function Universe() {
  return (
    <div className="container ">
      <div className="row mx-5">
        <h2 className="text-center mt-5 mb-4">The Zerodha Universe</h2>
        <p className="text-center mb-5" style={{fontSize:"1.2rem"}}>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img
            src="media\images\zerodhaFundhouse.png"
            alt="kite"
            className="logo"
          />
          <p className="text-small ">
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img
            src="media\images\sensibullLogo.svg"
            alt="kite"
            className="logo"
          />
          <p className="text-small">
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img
            src="media\images\goldenpiLogo.png"
            alt="kite"
            className="logo"
          />
          <p className="text-small ">
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img src="media\images\streakLogo.png" alt="kite" className="logo" />
          <p className="text-small">
            Systematic trading platform that allows you to create and backtest
            strategies without coding
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img
            src="media\images\smallcaseLogo.png"
            alt="kite"
            className="logo"
          />
          <p className="text-small">
            Thematic investing platform that helps you invest in diversified
            Basket of stocks of ETF
          </p>
        </div>
        <div className="col-lg-4 col-md-6 col-12 text-center p-3 mb-5">
          <img src="media\images\dittoLogo.png" alt="kite" className="logo" />
          <p className="text-small text-muted">
            Personalized advice on life and health insurance. No spam and no
            mis-selling
          </p>
        </div>
          <button className='p-2 btn btn-primary fs-5 mb-5' style={{width:"20%", margin:"0 auto"}}>Sign Up</button>
      </div>
    </div>
  );
}

export default Universe;
