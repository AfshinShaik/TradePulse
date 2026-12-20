import React from 'react';

function Awards() {
    return ( 
        <div className='container-fluid px-5 mt-5 mb-5'>
            <div className='row'>
                <div className='col-lg-6 p-1 mb-5'>
                    <img src='media/images/largestBroker.svg' alt="award" style={{width:"80%"}}></img>
                </div>
                <div className='col-lg-6 p-3 '>
                    <h1>Largest stock broker in India</h1>
                    <p className='mt-3 fs-5'>2+ millon Zerodha clients contribute to over 15% of all retail order volumes in India daily by trading and investing in:</p>
                    <div className='row mt-5 mb-4'>
                        <div className='col-6'>
                            <ul>
                                <li className='mb-3 '>Futures and Options</li>
                                <li className='mb-3 '>Commodity derivates</li>
                                <li className='mb-3 '>Currency derivates</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                                <li className='mb-3 '>Stocks & IPOs</li>
                                <li className='mb-3 '>Direct mutual funds</li>
                                <li className='mb-3 '>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' alt="press" style={{width:"90%"}}></img>

                </div>
            </div>
        </div>
     );
}

export default Awards;