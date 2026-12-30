import React from "react";
function LeftSection({
  imageUrl,
  productName,
  productDescription,
  firstLink,
  secondLink,
  googlePlay,
  appstore,
  showLinks=true,
  showStore=true,
  showFirstLink=true,
  showSecondLink=true,
  firstLinkText,
  secondLinkText,

}) {
  return (
    <div className="container py-5">
      <div className="row justify-content-between align-items-center">
        <div className="col-lg-6 col-md-6 col-12 text-center mb-4 mb-md-0">
          <img
            src={imageUrl}
            alt="kite"
            className="img-fluid"
            style={{ maxWidth: "100%" }}
          />
        </div>

        <div className="col-lg-4 offset-lg-1 col-md-6 col-12">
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
          { showLinks && (
          <div className="mt-4">
            { showFirstLink && (
            <a href={firstLink} className="text-decoration-none me-5">
              {firstLinkText}{" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
)}
 { showSecondLink && (
            <a href={secondLink} className="text-decoration-none">
              {secondLinkText} {" "}
              <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
 )}
          </div>
          )}
{showStore &&(
          <div className="mt-4">
            <a href={googlePlay} className="me-4">
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google"
                className="img-fluid"
              />
            </a>
            <a href={appstore}>
              <img src="media/images/appstoreBadge.svg" alt="Apple" />
            </a>
          </div>
)}
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
