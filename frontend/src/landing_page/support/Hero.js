import React from 'react';

function Hero() {
    return ( 
      
        <div className='container-fluid mb-5 p-5' id='supportHero'>
            <div className='row mb-5'>
                <div className="d-flex justify-content-between align-items-center mb-3">
 
                    <p className="mb-0 fs-4 fw-bold mt-4 ml-4">Support</p>
                    <a href="/your-link" className="fs-5 mt-4  text-white  link-underline-opacity-0 link-underline-opacity-100-hover ">Track Tickets →</a>
</div>

            </div>
            <div className='row'>
                <div className='col-1'></div>
            <div className='col-5'>
                <h1 className='mb-5'>How can we help you today?</h1>
               <input type="text" className="form-control form-control-lg border-0 shadow-sm p-3 my-3 "
  placeholder="Eg: how do I activate F&O, why is my order rejected..." />

                <a className='fs-5 link-underline-opacity-0 link-underline-opacity-100-hover text-white me-4' href="http" > Track account opening</a>
                <a className='fs-5 link-underline-opacity-0 link-underline-opacity-100-hover text-white me-4'  href="http" >Track segment activation</a>
                <a className='fs-5 link-underline-opacity-0 link-underline-opacity-100-hover text-white me-4' href="http" >Intraday margins</a><br/>
                <a className='fs-5 link-underline-opacity-0 link-underline-opacity-100-hover text-white me-4'  href="http" >Kite user manual</a>
            </div>
        <div className="col-lg-6 ">
          <div className=" p-4 h-10">
            <p className='fs-3 fw-semibold  mb-3'>Features</p>
            <ul>
                <li><a className='fs-5   text-white link-underline-opacity-0 link-underline-opacity-100-hover'   href="http" > Current takeovers and Delisting-January 2024</a></li><br/>
                <li><a className='fs-5  text-white link-underline-opacity-0 link-underline-opacity-100-hover'   href="http" >Latest Intraday leverages - MIS & CO</a><br/></li>
            </ul>
          </div>
          </div>
        </div>
        </div>
     );
}

export default Hero;