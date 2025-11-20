import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import img1 from '../assets/images/m1.webp';
import img2 from '../assets/images/m2.webp';
import img3 from '../assets/images/m3.webp';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Signin() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);



  

  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: 'cornsilk' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        OUTLANDIC
    </Link>

    {/* Toggler */}
    <button
      className="navbar-toggler bg-white mx-2"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    {/* Menu Items */}
    <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
        <li className="nav-item mx-2">
          <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-black d-flex align-items-center">Accessories</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-black d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-black d-flex align-items-center">Get in Touch</Link>
        </li>
      
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-black d-flex align-items-center">Guidance</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-black d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        <li className="nav-item mx-2 py-2">
          <a href="tel:+919442482810" className="btn btn-success">
            📞 Call Us: +91 9442482810
          </a>
        </li>

        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>

 
   
  
     
   
        {/* Hero Carousel with Only Images */}
          <div id="heroCarousel" className="carousel slide mt-5" data-bs-interval="false">
            <div className="carousel-indicators">
              <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
              <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
              <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
                  
    
            </div>
    
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={img1} className="d-block w-100" alt="Slide 1"/>
              </div>
    
              <div className="carousel-item">
                            <img src={img2} className="d-block w-100" alt="Slide 1"/>
    
              </div>
     <div className="carousel-item">
                            <img src={img3} className="d-block w-100" alt="Slide 1"/>
    
              </div> 
              
            </div>
    
            <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
    
        
    
{/* Hero Section */}
<section className="bg-dark  mt-5 text-light text-center py-5">
<div className="container">
<h1 className="display-4 fw-bold">Premium Fishing & Hunting Gear</h1>
<p className="lead text-light  mt-3">
Explore top‑quality equipment designed for performance, durability, and the wild.
</p>
<Link to="/shop" className="btn btn-primary btn-lg mt-3 px-4">Shop Now</Link>
</div>
</section>


{/* Features Section */}
<section className="py-5">
<div className="container">
<div className="row text-center g-4">
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded">
<h4 className="fw-bold  text-dark mb-2">Fishing Gear</h4>
<p className="text-dark">
Rods, reels, bait, and accessories trusted by professionals.
</p>
</div>
</div>
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded">
<h4 className="fw-bold  text-dark mb-2">Hunting Equipment</h4>
<p className="text-dark">
Rifles, optics, apparel, and tools for every environment.
</p>
</div>
</div>
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded">
<h4 className="fw-bold text-dark mb-2">Outdoor Essentials</h4>
<p className="text-dark">
Survival kits, backpacks, knives, and field gear.
</p>
</div>
</div>
</div>
</div>
</section>


{/* Best Sellers */}
<section className="py-5">
<div className="container">
<h2 className="text-center text-light fw-bold mb-4">Best Sellers</h2>
<div className="row g-4">
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body text-center">
<h5 className="card-title fw-semibold">Pro Fishing Rod</h5>
<p className="text-muted">Lightweight, durable, perfect balance.</p>
<button className="btn btn-outline-primary">View</button>
</div>
</div>
</div>
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body text-center">
<h5 className="card-title fw-semibold">Hunting Scope X9</h5>
<p className="text-muted">Crystal‑clear optics for precision.</p>
<button className="btn btn-outline-primary">View</button>
</div>
</div>
</div>
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body text-center">
<h5 className="card-title fw-semibold">Tactical Survival Kit</h5>
<p className="text-muted">Everything you need for the wild.</p>
<button className="btn btn-outline-primary">View</button>
</div>
</div>
</div>
</div>
</div>
</section>
{/* Brand Logos */}
<section className="py-5 bg-light text-center">
<div className="container">
<h2 className="fw-bold mb-4">Trusted By Top Brands</h2>
<div className="d-flex justify-content-center gap-5 flex-wrap">
<span className="fw-semibold text-muted">BrandOne</span>
<span className="fw-semibold text-muted">WildGear</span>
<span className="fw-semibold text-muted">ProOutdoors</span>
<span className="fw-semibold text-muted">HuntTech</span>
</div>
</div>
</section>





{/* Promo Banner */}
<section className="py-4 bg-danger text-light text-center">
<h3 className="fw-bold mb-0">🔥 Limited Time: 20% Off All Fishing Gear!</h3>
</section>

<section className="py-5 bg-light">
<div className="container">
<h2 className="text-center fw-bold mb-4">What Our Customers Say</h2>
<div className="row g-4">
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded h-100 text-center">
<p className="text-muted fst-italic">“Amazing quality gear! Helped me land my biggest catch.”</p>
<h6 className="fw-bold mt-3">— Jason H.</h6>
</div>
</div>
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded h-100 text-center">
<p className="text-muted fst-italic">“Fast shipping and great customer support. Highly recommend!”</p>
<h6 className="fw-bold mt-3">— Emily R.</h6>
</div>
</div>
<div className="col-md-4">
<div className="p-4 shadow-sm bg-white rounded h-100 text-center">
<p className="text-muted fst-italic">“Reliable and durable—perfect for my hunting trips.”</p>
<h6 className="fw-bold mt-3">— Mark K.</h6>
</div>
</div>
</div>
</div>
</section>


{/* CTA */}
<section className="py-5 bg-warning text-light text-center">
<div className="container">
<h2 className="fw-bold">Ready for Your Next Adventure?</h2>
<p className="mt-2 mb-4">
Get top‑quality gear and expert guidance to elevate your outdoor experience.
</p>
<button className="btn btn-light px-4 py-2 fw-semibold">Get Started</button>
</div>
</section>

    
     
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               OUTLANDIC
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p>OUTLANDIC &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Signin;
  