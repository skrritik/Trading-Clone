// import React from "react";
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <div>
//       <nav
//         class="navbar navbar-expand-lg border-bottom"
//         style={{ backgroundColor: "#FFF;" }}
//       >
//         <div class="container p-2">
//           <Link
//             class="navbar-brand"
//              to="/"
//           >
//             <img
//               src="media\images\logo.svg"
//               style={{ width: "25%" }}
//               alt="logo"
//             />
//           </Link>
         
//           <div class="collapse navbar-collapse" id="navbarSupportedContent" >
//             <form class="d-flex" role="search">
//               <ul class="navbar-nav  ">
//                 <li class="nav-item">
//                   <Link
//                     class="nav-link "
//                     aria-current="page"
//                     to="/signup"
//                   >
//                     SignUp
//                   </Link>
//                 </li>
//                 <li class="nav-item">
//                   <Link class="nav-link"  to="/product">
//                     Product
//                   </Link>
//                 </li>
//                 <li class="nav-item">
//                   <Link class="nav-link"  to="/support">
//                     Support
//                   </Link>
//                 </li>
//                 <li class="nav-item">
//                   <Link class="nav-link"  to="/about">
//                     About
//                   </Link>
//                 </li>
//                 <li class="nav-item">
//                   <Link class="nav-link"  to="/pricing">
//                     Pricing
//                   </Link>
//                 </li>
//               </ul>
//             </form>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default Navbar;



import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg border-bottom"
        style={{ backgroundColor: "#FFF" }}
      >
        <div className="container p-2">

          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img
              src="media/images/logo.svg"
              style={{ width: "25%" }}
              alt="logo"
            />
          </Link>

          {/* Navigation links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/signup">
                  SignUp
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/product">
                  Product
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/support">
                  Support
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/pricing">
                  Pricing
                </Link>
              </li>

              {/* Login at extreme right */}
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  Login
                </Link>
              </li>
            </ul>
          </div>

        </div>
      </nav>
    </div>
  );
}

export default Navbar;
