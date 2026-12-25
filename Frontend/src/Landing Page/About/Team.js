import React from "react";
function Team() {
  return (
    <div className="container ">
      <div className="row text-center mx-auto fs-3 my-5  fw-medium">
        <p>People</p>
      </div>

      <div className="row p-5 align-items">
     
        <div className="col-lg-4  col-md-4 col-12 mx-2 text-center">
          <img
            src="media\images\nithinKamath.jpg"
            alt="nitinKamath_ka_photo"
            style={{ borderRadius: "50%", width: "330px" }}
          ></img>
          <div className=" mt-3">
          <p>Nithin Kamath</p>
          <p>Founder,CEO</p>
          </div>
        </div>
        <div className="col-1"></div>
        <div
          className="col-lg-6  col-md-4 col-12 "
          style={{ fontSize: "1.1rem", lineHeight: "2rem" }}
        >
          <p>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
            <br />
            <br />
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
            <br />
            <br />
            Playing basketball is his zen.
            <br />
            <br />
            Connect on Homepage / TradingQnA / Twitter
          </p>
        </div>
        <div className="col-1"></div>
      </div>
    </div>
  );
}

export default Team;
