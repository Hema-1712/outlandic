import React, { useEffect, useState } from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import img1 from '../assets/images/s1.webp';
import img2 from '../assets/images/s2.webp';
import img3 from '../assets/images/s3.webp';
import img4 from '../assets/images/s4.webp';
import img5 from '../assets/images/s5.webp';
import img6 from '../assets/images/s6.webp';
import img7 from '../assets/images/s7.webp';
import img8 from '../assets/images/s8.webp';
import img9 from '../assets/images/s9.webp';
import img10 from '../assets/images/s10.webp';
import img11 from '../assets/images/s11.webp';
import img12 from '../assets/images/s12.webp';
import img13 from '../assets/images/s13.webp';
import img14 from '../assets/images/s14.webp';
import img15 from '../assets/images/s15.webp';

function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const allProducts = [
    { id: 1, name: "Cabral Outdoors Rod Bag 9ft", price: 89.99, desc: "Durable, lightweight, high-performance.", rating: 4.8, tag: "Hot", img: img1 },
    { id: 2, name: "KrillKast Shrimp lures with hook | 13cm | 17g | 1 Pcs", price: 129.99, desc: "Smooth drag, corrosion-resistant.", rating: 4.5, tag: "New", img: img2 },
    { id: 3, name: "Hawas GT Killer | 49g -94g", price: 199.99, desc: "Precision long-range clarity.", rating: 4.9, tag: "Sale", img: img3 },
    { id: 4, name: "Sufix Supreme Premium copolymer monofilament line | 300m", price: 59.99, desc: "Complete outdoor essentials.", rating: 4.1, tag: "Hot", img: img4 },
    { id: 5, name: "Sufix SW Saltwater Monofilament Line | 300m", price: 400, desc: "Razor sharp, ergonomic grip.", rating: 4.3, tag: "New", img: img5 },
    { id: 6, name: "Linx Nylon Coated Trace-Black | 6&9inch |20-40lb | 10 pcs per pkt", price: 480, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img6 },
    { id: 7, name: "Okuma Ceymar HD Spinning Reel|CHD-C5000XA", price: 5990, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img7 },
    { id: 8, name: "Owner Kizuna FC Fluorocarbon Leader |50m| 50lb-60lb", price: 2100, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img8 },
    { id: 9, name: "Kyncilor Fishing Gloves -M/L/XL", price: 790, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img9 },
    { id: 10, name: "Jig Hook with 90-Degree Round Bend 5/0-6/0", price: 379.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img10 },
    { id: 11, name: "CORAL Salt Water Sabiki Hooks (Green)", price: 79.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img11 },
    { id: 12, name: "Flareon Handyman All - Purpose Cleaner", price: 719.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img12 },
    { id: 13, name: "Flareon Pitchfork", price: 479.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img13 },
    { id: 14, name: "Daiwa Powermesh game travel 8-10ft Spinning Rod", price: 6579.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img14 },
    { id: 15, name: "Wilderness Backpack", price: 79.99, desc: "High-capacity and waterproof.", rating: 4.6, tag: "Sale", img: img15 },
  ];

  const [search, setSearch] = useState("");
  const [price, setPrice] = useState(300);
  const [sort, setSort] = useState("");

  // FIXED: missing state
  const [page, setPage] = useState(1);

  // Filtering
  let filtered = allProducts
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => p.price <= price);

  // Sorting
  if (sort === "low-high") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high-low") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  // FIXED: Pagination logic
  const productsPerPage = 6;
  const start = (page - 1) * productsPerPage;
  const paginated = filtered.slice(start, start + productsPerPage);

  const totalPages = Math.ceil(filtered.length / productsPerPage);

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'cornsilk' }}
        data-aos="fade-right"
      >
        <div className="container-fluid">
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

          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black">Home</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/shop" className="nav-link text-black">Accessories</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/about" className="nav-link text-black">About Us</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/contact" className="nav-link text-black">Get in Touch</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/sup" className="nav-link text-black">Guidance</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/signin" className="nav-link text-black">Get Started</Link>
              </li>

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

              <li className="nav-item mx-2">
                <Link to="/login" className="btn btn-primary fw-bold px-3 py-1">
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Loyalty Section */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Join Our Loyalty Program</h2>
          <p className="text-muted mb-4">Earn points on every purchase, unlock rewards, and get member-only discounts.</p>
          <button className="btn btn-primary px-4">Join Now</button>
        </div>
      </section>

      {/* Main Shop Section */}
      <div className="bg-light py-5 min-vh-100">
        <div className="container">
          <div className="text-center mb-4">
            <h1 className="fw-bold">Shop</h1>
            <p className="text-muted fs-5">Premium gear for fishing & hunting</p>
          </div>

          {/* Filters */}
          <div className="row mb-4 g-3">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Search products..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
            </div>

            <div className="col-md-4">
              <label className="form-label fw-semibold">Max Price: ${price}</label>
              <input
                type="range"
                className="form-range"
                min="0"
                max="8000"
                value={price}
                onChange={(e) => { setPrice(e.target.value); setPage(1); }}
              />
            </div>

            <div className="col-md-4">
              <select className="form-select" onChange={(e) => setSort(e.target.value)}>
                <option value="">Sort By</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          <div className="row g-4">
            {paginated.map((item) => (
              <div className="col-md-4" key={item.id}>
                <div className="card h-100 shadow-sm position-relative">
                  <span className="badge bg-danger position-absolute top-0 end-0 m-2">{item.tag}</span>
                  <img src={item.img} className="img-fluid" alt="hunts" />
                  <div className="card-body text-center">
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="text-muted small">{item.desc}</p>
                    <p className="fw-semibold">${item.price}</p>
                    <p className="text-warning">⭐ {item.rating}</p>
                    <button className="btn btn-primary px-4">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Buttons */}
          <div className="d-flex justify-content-center mt-4 gap-2">
            <button
              className="btn btn-outline-primary"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </button>

            <span className="px-3 py-2 bg-white border rounded">
              Page {page} of {totalPages}
            </span>

            <button
              className="btn btn-outline-primary"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-3">Coming Soon</h2>
          <p className="text-muted mb-4">Get ready for our newest gear drops, arriving soon!</p>
          <div className="row g-4 justify-content-center">
            <div className="col-md-3">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <h5 className="fw-semibold">UltraGrip Hunting Boots</h5>
                <p className="text-muted">Releasing next month</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <h5 className="fw-semibold">CarbonLite Fishing Rod</h5>
                <p className="text-muted">Launching soon</p>
              </div>
            </div>
            <div className="col-md-3">
              <div className="p-4 bg-white shadow-sm rounded h-100">
                <h5 className="fw-semibold">Pro Survival Knife Set</h5>
                <p className="text-muted">Coming this season</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold text-light">Subscribe for Updates</h2>
          <p className="text-light">Get exclusive discounts, tips, and new product alerts.</p>
          <div className="d-flex justify-content-center">
            <input type="email" className="form-control w-25 me-2" placeholder="Enter your email" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="slide-right">
          <div className="footer-links">
            <h4>OUTLANDIC</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SHOP</h3>
            <ul>
              <li><a href="#">All Products</a></li>
              <li><a href="#">Categories</a></li>
              <li><a href="#">Track Your Order</a></li>
              <li><a href="#">Quality Check</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="text-white mb-3">Stay Updated</h4>
            <p className="mb-3">Subscribe for the latest digital assets & offers.</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input type="email" className="form-control" placeholder="Enter your email" required />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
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

export default Shop;
