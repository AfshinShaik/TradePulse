import React from 'react';

function Hero() {
    return ( 
        
        <div className='container mb-5'>
            <div className='row text-center mt-5 mb-5'> 
                <h1 className='fs-1'>Zerodha Products</h1>
                <p className='text-muted fs-4'>Sleek, modern and intuitive trading platforms</p>
                <a
    href="/pricing"
    className="p-3 fs-5 btn btn-primary mb-5 mt-4 btn-lift fw-bold"
    style={{ width: "25%", margin: "0 auto" }}
>
    Explore investment offerings
    <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
</a>
            </div>
        </div>
     );
}

export default Hero;