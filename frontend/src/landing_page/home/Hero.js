import React from 'react';

function Hero() {
    return ( 
        
        <div className='container p-5 mb-5' >
            <div className='row text-center' >
                <img src='media/images/homeHero.png' alt='Home Page' className='mb-5'></img>
                <h1 className='mt-5 mb-3'>Invest in everything</h1>
                <p className='fs-5 mb-3'> Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
                <button className=' p-3 fs-5 btn btn-primary mb-5 mt-4 btn-lift' style={{width:"25%" , margin :' 0 auto'}}>SignUp Now  </button>

            </div>
        </div>
     );
}

export default Hero;