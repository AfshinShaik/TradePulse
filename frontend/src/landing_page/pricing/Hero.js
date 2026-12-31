import React from 'react';

function Hero() {
    return ( 
         <div className="container my-5">
      {/* 1. TOP SECTION: Three lines of text */}
      <div className="row mb-5 text-center">
        <div className="col-lg-10 col-md-6 mx-auto">           
          <h1 className=" fs-1 mb-3">Pricing</h1>
          <p className="fs-4 text-muted mb-2">
          Free equity investments and flat ₹20 intraday and F&O trades
          </p>
          
        </div>
      </div>

      {/* 2. MIDDLE SECTION: Three boxes with curved corners & hover lift */}
      <div className="row g-4 mb-5 mt-5 wide-boxes-row">
        <div className="col-lg-4 text-center">
          <div className="lift-card p-4 h-100">
            <img src='media/images/pricingEquity.svg' alt='pricing hero'  style={{width:"70%"}}/>      
            <h4 className='fs-3 mt-2 mb-2'>Free Equity Delivery</h4>
            <p className="text-muted mb-3 mt-3 fs-5 ">
             All equity delivery investments (NSE , BSE) are absolutely free--₹0 brokerage
            </p>
          </div>
        </div>

        <div className="col-lg-4 text-center">
          <div className="lift-card p-4 h-100">
           <img src='media/images/intradayTrades.svg' alt="price plans"  style={{width:"70%"}}/>    
            <h4 className='fs-3 mt-2 mb-2'>Intraday and F&O trades</h4>
            <p className="text-muted mb-3 mt-3 fs-5 ">
                Flat ₹20 or 0.03% (whichever is lower) per executed order
            </p>
          </div>
        </div>

        <div className="col-lg-4 text-center">
          <div className="lift-card p-4 h-100">
            <img src='media/images/pricingEquity.svg' alt="pricing sec"  style={{width:"70%"}}/>    
            <h4 className='fs-3 mt-2 mb-2'>Free direct MF</h4>
            <p className="text-muted mb-4 mt-3 fs-5 ">
              All direct mutual funds investments are free--₹0 commission & DP charges
            </p>
          </div>
        </div>
      </div>
      <div className='row text-center mb-5'>
         <button className=' p-3 fs-5 btn btn-primary mb-5 mt-4 btn-lift fw-bold' style={{width:"25%" , margin :' 0 auto'}}> Get Started   <i class="fa fa-long-arrow-right" aria-hidden="true"></i></button>

      </div>
       <div className='row text-center mt-5' >             
            <h1 className='mt-5 mb-3 display-4 fw-semibold'>Open a Zerodha account</h1>
            <p className='fs-4 text-muted mb-4'>Join 1.5+ Crore investors who trust Zerodha for its modern platforms, <br/> ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
            <button className=' p-3 fs-5 btn btn-primary mb-4 mt-4 btn-lift fw-bold' style={{width:"25%" , margin :' 0 auto'}}>SignUp for FREE</button>
            <p className='text-muted fs-5'> <i class="fa fa-shield" aria-hidden="true"></i> SEBI Registered & Trusted by millions</p>
        </div>

      </div>
      

     );
}

export default Hero;