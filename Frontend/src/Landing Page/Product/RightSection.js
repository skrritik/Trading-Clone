import React from "react";
function RightSection({
  imageUrl,
  productName,
  productDescription,
   firstLink,
  firstLinkText,

}) {
  return (
    <div className="container py-5">
      <div className="row justify-content-between align-items-center">
               <div className="col-lg-4 col-md-6 col-12">
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: "400",
              color: "#424242",
              marginBottom:"22px"
            }}
          >
            {productName}
          </h1>
          <p
            style={{
              color: "#666",
              fontSize: "18px",
              lineHeight: "1.6",
              maxWidth: "450px",
            }}
          >
            {productDescription}
          </p>
          <div className="mt-4">
            <a href={firstLink} className="text-decoration-none me-5">
              {firstLinkText} {" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
         
        </div>
         <div className="col-lg-7 col-md-6 col-12 text-center mb-4 mb-md-0">
          <img
            src={imageUrl}
            alt="kite"
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}


export default RightSection;