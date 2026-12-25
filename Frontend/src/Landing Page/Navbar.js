import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav
        class="navbar navbar-expand-lg border-bottom"
        style={{ backgroundColor: "#FFF;" }}
      >
        <div class="container p-2">
          <Link
            class="navbar-brand"
             to="/"
          >
            <img
              src="media\images\logo.svg"
              style={{ width: "25%" }}
              alt="logo"
            />
          </Link>
         
          <div class="collapse navbar-collapse" id="navbarSupportedContent" >
            <form class="d-flex" role="search">
              <ul class="navbar-nav  ">
                <li class="nav-item">
                  <Link
                    class="nav-link "
                    aria-current="page"
                    to="/signup"
                  >
                    SignUp
                  </Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link"  to="/product">
                    Product
                  </Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link"  to="/support">
                    Support
                  </Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link"  to="/about">
                    About
                  </Link>
                </li>
                <li class="nav-item">
                  <Link class="nav-link"  to="/pricing">
                    Pricing
                  </Link>
                </li>
              </ul>
            </form>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
