import React from 'react';

function Universe() {
    return ( 
      <div className='container'>
        <div className='row text-center'>
             <h1 className='display-4  fw-semibold mb-3'>The Zerodha Universe</h1>
            <p className='text-muted fs-4 p-3'>Extend your trading and investment experience even further with our partner platforms</p>
        </div>
        <div className='row'>
            <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/zerodhaFundhouse.png' className='mb-4 mt-4'  style={{width:"50%"}} alt='fund house'></img>
                <p className='text-muted fs-6 mb-5 p-3'>Our asset management venture that is <br/> creating simple&transparent index <br/>    funds to help you save for your goals.</p>
            </div>
             <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/sensibullLogo.svg' className='mb-5 mt-4'  style={{width:"50%"}} alt='Sensibull'></img>
                <p className='text-muted fs-6 mb-5'>Options trading platform that lets you <br/> create strategies, analyze positions, and <br/> examine data points like open interest, <br/> FII/DII, and more.</p>
            </div>
             <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/tijori.svg' className='mb-4 mt-4'  style={{width:"40%"}} alt='Tijori'></img>
                <p className='text-muted fs-6 mb-5'>Investment research platform that offers <br/> detailed insights on stocks, sectors, <br/> supply chains, and more.</p>
            </div>
           

        </div>
        <div className='row'>
            <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/streakLogo.png'  className='mb-4 mt-4'  style={{width:"50%"}}  alt='Streak'></img>
                <p className='text-muted fs-6 mb-5'>Systematic trading platform that allows <br/> you to create and backtest strategies <br/> without coding.</p>
            </div>
            <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/smallcaseLogo.png'  className='mb-4 mt-4'  style={{width:"50%"}}  alt='Small case'></img>
                <p className='text-muted fs-6 mb-5'>Thematic investing platform that helps <br/> you invest in diversified baskets of stocks<br/> or ETFs.

</p>
            </div>
            <div className='col-lg-4 p-4 text-center'>
                <img src='media/images/dittoLogo.png'  className='mb-4 mt-4'  style={{width:"40%"}}  alt='Ditto'></img>
                <p className='text-muted fs-6 mb-5'>Personalized advice on life and health<br/> insurance. No spam and no mis-selling.</p>
            </div>
        </div>
       
      </div>
     );
}

export default Universe;