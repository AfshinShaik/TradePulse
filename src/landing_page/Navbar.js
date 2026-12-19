import React from 'react';

function Navbar() {
    return ( 
        
            <nav class="navbar navbar-expand-lg border-bottom" style={{backgroundColor:"#FFF;"}}>
  <div class="container p-2">
    <a class="navbar-brand" href="http">
        <img src='media/images/logo.svg' style={{width:"30%"}} alt='logo'></img>
    </a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      
      <form class="d-flex" role="search">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item">
          <a class="nav-link active fs-5" aria-current="page" href="http">Sign Up</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active fs-5" href="http">About</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active fs-5" href="http">Products</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active fs-5" aria-current="page" href="http">Pricing</a>
        </li>
        <li class="nav-item">
          <a class="nav-link active fs-5" href="http">Support</a>
        </li>
        
     
      </ul>
      </form>
    </div>
  </div>
</nav>
        
     );
}

export default Navbar;