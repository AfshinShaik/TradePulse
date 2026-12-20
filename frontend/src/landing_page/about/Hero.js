import React from 'react';


function Hero() {
    return ( 
        <div className="container my-5">
      {/* 1. TOP SECTION: Three lines of text */}
      <div className="row mb-5 text-center">
        <div className="col-lg-10 col-md-6 mx-auto">
          <h1 className=" fs-1 mb-3">We pioneered the discount broking model in India.</h1>
          <p className="fs-4 text-muted mb-2">
            Now, we are breaking ground with our technology.
          </p>
          
        </div>
      </div>

      {/* 2. MIDDLE SECTION: Three boxes with curved corners & hover lift */}
      <div className="row g-4 mb-5 mt-5 wide-boxes-row">
        <div className="col-lg-4">
          <div className="lift-card p-4 h-100">
            <i class="fa fa-line-chart text-primary mb-2 mt-3" style={{ fontSize: "55px"}} aria-hidden="true"></i>
            <h4 className='fs-2 mt-2 mb-2'>Our Beginning</h4>
            <p className="text-muted mb-3 mt-3 fs-5 ">
              We started in 2010 to break barriers in trading —cost, support, and technology.
            </p>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="lift-card p-4 h-100">
            <i class="fa fa-users text-primary mb-2 mt-3" style={{ fontSize: "55px"}} aria-hidden="true"></i>
            <h4 className='fs-2 mt-2 mb-2'>Massive Scale</h4>
            <p className="text-muted mb-3 mt-3 fs-5 ">
              1.5+ crore users trust our ecosystem, contributing to 15% of India’s retail trading.
            </p>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="lift-card p-4 h-100">
            <i class="fa fa-lightbulb-o text-primary mb-2 mt-3"  style={{ fontSize: "55px"}} aria-hidden="true"></i>
            <h4 className='fs-2 mt-2 mb-2'>Innovation</h4>
            <p className="text-muted mb-3 mt-3 fs-5 ">
              Through Rainmatter and community initiatives, we empower traders and startups.
            </p>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM SECTION: Space divided into two columns */}
      <div className="row g-4 pt-3 wide-boxes-row">
        <div className="col-md-6">
         
          <p className="fs-5">
            We named the company Zerodha, combining "Zero" and "Rodha", meaning barrier.
          </p>
          <p className="fs-5">
            Today, our pricing and technology make us India's biggest stock broker.
          </p>
        </div>

        <div className="col-md-6">
          
          <p className="fs-5">
            Explore our blog or see what the media says about us.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;

