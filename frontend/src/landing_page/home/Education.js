import React from 'react';

function Education() {
    return ( 
        <div className='container-fluid mt-5 mb-5' style={{ marginTop: "80px", marginBottom: "80px" }}>
            <div className='row mt-5'>
                <div className='col-lg-6 mt-5 mb-5'>
                    <img src='media/images/education.svg' style={{width:"80%"}} alt="award"></img>
                </div>
                <div className='col-lg-6'>
                    <h1 className='fs-1 mb-5 mt-5'>Free and open market education</h1>
                    <p className='mb-4 text-muted fs-4'> Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                     <a href='http' className='mx-5 fs-5 ' style={{textDecoration:'none'}}>Varsity  <i class="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                     <p className='mb-4 mt-5 text-muted fs-4'> TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                     <a href='http' className='mx-5 fs-5' style={{textDecoration:'none'}}>TradingQ&A  <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
     );
}

export default Education;