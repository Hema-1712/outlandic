import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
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

 
   <div className="bg-dark text-light py-5 min-vh-100">
<div className="container">
<div className="row justify-content-center mb-5">
<div className="col-lg-8 text-center">
<h1 className="fw-bold text-light mb-3">Guidance & Support</h1>
<p className="text-light fs-5">
Get expert tips, how‑to instructions, and best practices to make the most
out of your fishing and hunting gear.
</p>
</div>
</div>


<div className="row g-4">
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h4 className="fw-semibold mb-3">Fishing Tips</h4>
<ul className="text-muted list-unstyled">
<li>How to choose the right fishing rod</li>
<li>Understanding bait types</li>
<li>Season‑based fishing techniques</li>
<li>Maintaining your fishing reel</li>
</ul>
</div>
</div>
</div>


<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h4 className="fw-semibold mb-3">Hunting Tips</h4>
<ul className="text-muted list-unstyled">
<li>Essential hunting gear checklist</li>
<li>How to track wildlife safely</li>
<li>Proper use of scopes and optics</li>
<li>Safety guidelines & regulations</li>
</ul>
</div>
</div>
</div>


<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h4 className="fw-semibold mb-3">Outdoor Survival</h4>
<ul className="text-muted list-unstyled">
<li>How to build a temporary shelter</li>
<li>Fire‑starting techniques</li>
<li>Navigation without GPS</li>
<li>Emergency first‑aid basics</li>
</ul>
</div>
</div>
</div>
</div>


<div className="mt-5 text-center">
<h3 className="fw-bold text-light mb-2">Need Personalized Guidance?</h3>
<p className="text-light mb-3">
Our experts can help you choose the right equipment and master your skills.
</p>
<Link to='/contact' className="btn btn-primary px-4 py-2">Get Expert Help</Link>
</div>
</div>
</div>
{/* Safety & Compliance */}
<section className="py-5 text-center">
<div className="container">
<h2 className="fw-bold mb-3">Safety & Compliance</h2>
<p className="text-muted mb-4">We follow all outdoor, fishing, and hunting safety regulations to ensure responsible gear usage.</p>
<ul className="list-unstyled text-muted">
<li>✔ Certified equipment standards</li>
<li>✔ Ethical sourcing & manufacturing</li>
<li>✔ Wildlife protection compliance</li>
</ul>
</div>
</section>
  <section className="py-5">
<div className="container">
<h2 className="text-center fw-bold mb-4">Latest Guides</h2>
<div className="row g-4">
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h5 className="fw-bold">Top 10 Fishing Techniques</h5>
<p className="text-muted">Learn the best methods used by professionals.</p>
<button className="btn btn-outline-primary btn-sm">Read More</button>
</div>
</div>
</div>
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h5 className="fw-bold">Essential Hunting Gear Checklist</h5>
<p className="text-muted">Everything you need for a safe, successful hunt.</p>
<button className="btn btn-outline-primary btn-sm">Read More</button>
</div>
</div>
</div>
<div className="col-md-4">
<div className="card shadow-sm h-100">
<div className="card-body">
<h5 className="fw-bold">Outdoor Survival Basics</h5>
<p className="text-muted">Master the essentials before heading into the wild.</p>
<button className="btn btn-outline-primary btn-sm">Read More</button>
</div>
</div>
</div>
</div>
</div>
</section>
     <section className="py-5">
<div className="container">
<h2 className="text-center fw-bold mb-4">Frequently Asked Questions</h2>
<div className="accordion" id="faqAccordion">
<div className="accordion-item">
<h2 className="accordion-header">
<button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#q1">
What is your return policy?
</button>
</h2>
<div id="q1" className="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
<div className="accordion-body">
We offer 30-day returns on all unused equipment.
</div>
</div>
</div>


<div className="accordion-item">
<h2 className="accordion-header">
<button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q2">
Do you ship internationally?
</button>
</h2>
<div id="q2" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
<div className="accordion-body">
Yes! We ship worldwide with tracking.
</div>
</div>
</div>


<div className="accordion-item">
<h2 className="accordion-header">
<button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#q3">
How can I contact support?
</button>
</h2>
<div id="q3" className="accordion-collapse collapse" data-bs-parent="#faqAccordion">
<div className="accordion-body">
Visit our Contact page or email support anytime.
</div>
</div>
</div>
</div>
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
  
  export default Sup;
  