import React from "react";
import { Link } from "react-router-dom";
function NotFound() {
  return (
    <div className="container text-muted">
      <div style={{ margin: "109px" }}>
        <h3 className="mb-3">
          404 <br />
        </h3>
        <h2>
          Kiaan couldn’t find that page. <br />
        </h2>

        <p style={{ fontSize: "18px" , margin:"8px 0"}}>
          We couldn’t find the page you were looking for.
        </p>
        <span>
          Visit,
          <Link style={{ color: "#007bff", display: "inline" }} to="/">
            Zerodha Homepage
          </Link>
        </span>
      </div>
    </div>
  );
}

export default NotFound;
