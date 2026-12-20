import React from 'react';

function Team() {
    return ( 
    
    <div className="container my-5">
     
      <div className="row mb-5 text-center">
        <div className="col">
          <h1 className="fs-1">People</h1>
          <p className="text-muted fs-5">The visionaries behind the product</p>
        </div>
      </div>

      {/* Centered Card */}
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="row lift-card p-4 align-items-center">
            
            {/* LEFT SIDE: Image */}
            <div className="col-lg-4 text-center">
              <img
                src="/media/images/nithinKamath.jpg"
                alt="founder"
                className="rounded-circle img-fluid"
                style={{ width: "90%" }}
              />
              <h5 className="mt-3 mb-1 fs-2">Saurav Gupta</h5>
              <p className="text-muted fs-5">Founder, CEO</p>
            </div>

            {/* RIGHT SIDE: Text & Links */}
            <div className="col-md-8">
              <p className="text-muted fs-5">
                Saurav Gupta bootstrapped and founded Zerodha in 2010 to
                overcome the hurdles he faced during his decade-long stint as a
                trader. Today, Zerodha has changed the landscape of the Indian
                broking industry.
              </p>
              <p className="text-muted fs-5">
                He is a member of the SEBI Secondary Market Advisory Committee
                (SMAC) and the Market Data Advisory Committee (MDAC).
              </p>
              <p className="text-muted fs-5 mb-4">
                Playing basketball is his zen.
              </p>

              <a
                href="/"
                className="me-4 fs-5"
                style={{ textDecoration: "none" }}
              >
                <i className="fa fa-globe me-1" aria-hidden="true"></i> HomePage
              </a>
              <a
                href="/"
                className="me-4 fs-5"
                style={{ textDecoration: "none" }}
              >
                <i className="fa fa-comments me-1" aria-hidden="true"></i> TradingQnA
              </a>
              <a
                href="/"
                className="fs-5"
                style={{ textDecoration: "none" }}
              >
                <i className="fa fa-twitter me-1" aria-hidden="true"></i> Twitter
              </a>
            </div>

          </div>
        </div>
      </div>
    </div>
  



     );
}

export default Team;