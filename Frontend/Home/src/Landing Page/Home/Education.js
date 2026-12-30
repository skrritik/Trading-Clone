import React from "react";
function Education() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col-6  ">
          <img src="media/images/education.svg" alt="education" style={{width:"70%"}} />
        </div>

        <div className="col-6">
          <h2 className="mb-4">Free and Open market education</h2>
          <p className="text-muted">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a href="www.google.co.in" className="mb-2" style={{ textDecoration: "none" }}>
            Varsity <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>

          <p className="text-muted mt-5">
            Trading Q&A the most active trading and investment market related
            queries.
          </p>
          <a href="www.google.co.in" style={{ textDecoration: "none" }}>
            Trading Q&A{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
