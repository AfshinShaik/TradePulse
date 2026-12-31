import React from 'react';

function Stats() {
    return ( 
        <div className='container-fluid px-5 ml-3 mb-5 mt-5'>
            <div className='row align-items-center'>
                <div className='  col-lg-6 pe-lg-5'>
                    <h1 className='fs-2 mb-5'>Trust with confidence</h1>

                    <h2 className='fs-4'>Customer first time always</h2>
                    <p className='mb-4 text-muted fs-5'>
                    That's why 1.5+ crore customers trust Zerodha with ₹4.5+ lakh crores of equity investments and contribute to 15% of daily retail exchange volumes in India
                    </p>
                    
                    <h2 className='fs-4 '>No spam or gimmicks</h2>
                    <p className='mb-4 text-muted fs-5'>
                        No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.
                    </p>
                    
                    <h2 className='fs-4 '>The Zerodha universe</h2>
                    <p className='mb-4 text-muted fs-5'>
                        Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.
                    </p>
                    
                    <h2 className='fs-4 '>Do better with money</h2>
                    <p className='mb-4 text-muted fs-5'>
                        With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.
                    </p>
                </div>
                <div className='col-lg-6 mt-5  ml-4'>
                    <img src='media/images/ecosystem.png' alt='ecesystem' style={{width:"100%"}}></img>
                    <div className='text-center'>
                        <a href='http' className='mx-5 ' style={{textDecoration:'none'}}>Explore our products <i className="fa fa-long-arrow-right" aria-hidden="true"></i> </a>
                        <a href='http' style={{textDecoration:'none'}}>Try Kite Demo <i class="fa fa-long-arrow-right" aria-hidden="true"></i></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;

