import React from "react";
function Hero() {
  return (
    <div className="container ">
      <div className="text-center text-muted ">
        <h1 className="mt-5 p-2 " >Technology</h1>
        <h3 className="fs-4">Sleek, modern and intuitive trading platforms</h3>
        <p className="mt-4 fs-5">
          Check out our{" "}
          <a href="www.google.co.in" style={{ textDecoration: "none" }}>
            investement offerings
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}

export default Hero;
