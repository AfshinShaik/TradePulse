import React from 'react';

function Pricing() {
    return ( 
        <div className='container-fluid px-5 mt-5 mb-5'>
            <div className='row mt-5 mb-5'>
                <div className='col-lg-4'> 
                    <h1 className='fs-1 mb-3'>Unbeatable pricing</h1>
                    <p className='mb-4 text-muted fs-4'> We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='http' className='mx-5 fs-5' style={{textDecoration:'none'}}>See Pricing  </a>
                        
                </div>
                <div className='col-2'></div>
                <div className='col-lg-6'>
                    <div className='row  text-center'>
                        <div className='col border p-4 '>
                            <h1 className='p-1 mb-3' >₹0 </h1>
                            <p>Free equity delivery and <br/>direct mutual funds </p>
                        </div>
                        <div className='col border p-4'>
                            <h1 className='p-1 mb-3' > ₹20</h1>
                            <p>Intraday and F&O </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
     );
}

export default Pricing;