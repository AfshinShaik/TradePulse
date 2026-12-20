import React from 'react';

function Brokerage() {
    return ( 
        <div className='container' >
            <div className="row g-4 mb-5 mt-5 wide-boxes-row">
        <div className="col-lg-8 ">
          <div className="border rounded-5 p-4 h-100">
           <p className='fs-3 fw-semibold p-3 text-primary'>Brokerage calculator  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></p>
            <ul>
                <li className='mb-3 fs-5'>Call & Trade and RMS auto-squareoff: ₹50 + GST per order.</li>
                <li className='mb-3 fs-5'>Digital contract notes will be sent via e-mail.</li>
                <li className='mb-3 fs-5'>Physical contract notes: ₹20 per note + courier charges.</li>
                <li className='mb-3 fs-5'>NRI (non-PIS): 0.5% or ₹100 per order.</li>
                <li className='mb-3 fs-5'>NRI (PIS): 0.5% or ₹200 per order.</li>
                <li className='mb-3 fs-5'>Debit balance orders: ₹40 per order instead of ₹20.</li>
            </ul>
          </div>
        </div>

        <div className="col-lg-4 ">
          <div className="border rounded-5 p-4 h-10">
            <p className='fs-3 fw-semibold text-center text-primary'>List of charges <i class="fa fa-long-arrow-right" aria-hidden="true"></i></p>
            <p className='fs-5 text-center'>View all detailed charges, taxes, and fees<br/> in one place.</p>
          </div>
        </div>

        
      </div>
        </div>
     );
}

export default Brokerage;