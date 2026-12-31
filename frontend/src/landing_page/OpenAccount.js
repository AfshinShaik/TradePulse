import React from 'react';
import { Link } from "react-router-dom";


function OpenAccount() {
    return ( 
       <div className='container p-5 mb-5' >
            <div className='row text-center' >
                
                <h1 className='mt-5 mb-3'>Open a Zerodha account</h1>
                <p className='fs-5 mb-3'> Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.</p>
                <Link to="/signup"><button className=' p-3 fs-5 btn btn-primary mb-5 mt-4 fw-bold' style={{width:"25%" , margin :' 0 auto'}}>SignUp for FREE</button>
                </Link>
            </div>
        </div>

     );
}

export default OpenAccount;

