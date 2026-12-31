import React from 'react';

function RightImage({imageUrl , productName , productDescription , tryDemo , learnMore , googlePlay , appStore}) {
    return ( 
        <div className='container-fluid px-5 mt-5 mb-5'>
            <div className='row mt-5 mb-5'>
                              
                <div className='col-lg-6 p-5 mb-5'>
                    <h2 className='fs-1 mt-5 mb-4 pl-3'>{productName}</h2>
                    <p className='text-muted fs-5 mb-4'>{productDescription}</p>
                    <div>
                    <a className='fs-5 text-primary p-4 mb-3' style={{textDecoration:"None"}} href={tryDemo} >Try Demo</a>
                    <a className='fs-5 text-primary mb-3' style={{marginLeft:"50px" , textDecoration:"None"}} href={learnMore} >Learn More</a> <br />
                    </div>
                    <div className='mt-4'>
                    <a href={googlePlay} > <img src="media/images/googlePlayBadge.svg" alt="right-plan" /></a>
                    <a href={appStore} style={{marginLeft:"50px" }} >   <img src="media/images/appStoreBadge.svg" alt="right img"/></a>
                    </div>
                </div>
                  <div className='col-1 mb-5'></div>
                 <div className='col-lg-5 p-5 mb-5'>
                    <img src={imageUrl} alt={productName} style={{width:"100%"}}/>

                </div>
              
            </div>
        </div>
     );
}

export default RightImage;