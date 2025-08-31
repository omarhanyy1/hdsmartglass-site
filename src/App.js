import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

// pages
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Thanks from './pages/Thanks';

export default function App() {
  return (
    <BrowserRouter>
      {/* Top contact bar */}
      <div className="topbar">
        <div className="container topbar-row">
          <div className="topbar-left">
            <a href="tel:+201021182200" className="topbar-link">📞 +20 102 118 2200</a>
            <span className="topbar-sep">•</span>
            <a href="mailto:sales@hdsmartglassegypt.com" className="topbar-link">✉️ sales@hdsmartglassegypt.com</a>
          </div>
          <div className="topbar-right">
            {/* Instagram */}
            <a className="topbar-icon" href="https://www.instagram.com/hdsmartglassegypt?igsh=MW9tOHk3c3B3Y2RuOA==" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.5 5.5 0 0 1 12 7.5zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5zM18 6.25a1.25 1.25 0 1 1-1.25 1.25A1.25 1.25 0 0 1 18 6.25z"/></svg>
            </a>
            {/* Facebook */}
            <a className="topbar-icon" href="https://www.facebook.com/share/174tFe7PBJ/?mibextid=wwXIfr" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.4.7-1.4 1.4V12h2.5l-.4 2.9H13v7A10 10 0 0 0 22 12z"/></svg>
            </a>
            {/* LinkedIn */}
            <a className="topbar-icon" href="https://www.linkedin.com/company/hdsmartglassegypt/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5A2.5 2.5 0 1 1 2.5 6a2.5 2.5 0 0 1 2.48-2.5zM3 8h4v13H3zM9 8h3.8v1.8h.1A4.2 4.2 0 0 1 17 7.6c3.3 0 3.9 2.2 3.9 5v8.4H17v-7.5c0-1.8 0-4-2.5-4s-2.9 2-2.9 3.8V21H9z"/></svg>
            </a>
            {/* WhatsApp */}
            <a className="topbar-icon" href="https://wa.me/201021182200" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11 11 0 0 0 3.4 20.6L2 22l1.5-.4a11 11 0 0 0 5 .1 11 11 0 0 0 12-9.9 11 11 0 0 0 0-8.3zM12 20a8 8 0 0 1-4-.9l-.3-.2-2.4.6.6-2.4-.2-.3A8 8 0 1 1 12 20zm4-5.3c-.2-.1-1.3-.7-1.4-.7s-.3-.1-.5.1-.5.7-.7.9-.3.2-.5.1a6.6 6.6 0 0 1-3-2.7c-.2-.4.2-.4.5-1a.5.5 0 0 0 0-.5c0-.1-.5-1.2-.7-1.7s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.1 2.1 0 0 0-.7 1.6 3.6 3.6 0 0 0 .8 2.1 8.3 8.3 0 0 0 3.3 2.9 3.8 3.8 0 0 0 2.2.7 2 2 0 0 0 1.3-.6 1.7 1.7 0 0 0 .4-1.1c0-.3 0-.5-.1-.5z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <a href="/" className="brand">
          <img src="/logo-1.png" alt="HD Smart Glass Logo" className="logo" />
        </a>
        <ul>
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/about">About</NavLink></li>
          <li><NavLink to="/products">Products</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
        </ul>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/products" element={<Products/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/thanks" element={<Thanks/>} />
      </Routes>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/201021182200"
        target="_blank"
        rel="noreferrer"
        className="wa-float"
        aria-label="WhatsApp Chat"
      >
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M19.1 17.3c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2s-.8 1-1 1.2c-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.6.2-.2.3-.4.4-.5.1-.2.1-.3 0-.5-.1-.2-.7-1.7-.9-2.3-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.3-.2.2-1 1-1 2.5s1 2.9 1.1 3.1c.2.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.3.2-1.5-.2-.1-.3-.1-.6-.2zM16 3C9.4 3 4 8.4 4 15c0 2.4.7 4.7 2 6.7L4 29l7.5-1.9c2 1.1 4.2 1.6 6.5 1.6 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-2 .1-3.9-.5-5.6-1.6l-.4-.3-4.4 1.1 1.2-4.3-.3-.4C5.3 18.6 4.7 16.8 4.7 15c0-6.1 5-11 11.1-11 6.1 0 11 4.9 11 11s-4.9 11-11 11z" fill="currentColor"/></svg>
      </a>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <img src="/logo-1.png" alt="HD Smart Glass Logo" className="logo footer-logo" />
          </div>
          <div>
            <div className="footer-head">Follow</div>
            <ul className="footer-links">
              <li><a href="https://www.instagram.com/hdsmartglassegypt?igsh=MW9tOHk3c3B3Y2RuOA==" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/share/174tFe7PBJ/?mibextid=wwXIfr" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://www.linkedin.com/company/hdsmartglassegypt/" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href="https://wa.me/201021182200" target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
          </div>
          <div>
            <div className="footer-head">Contact</div>
            <ul className="footer-links">
              <li><a href="mailto:sales@hdsmartglassegypt.com">sales@hdsmartglassegypt.com</a></li>
              <li><a href="tel:+201021182200">+20 102 118 2200</a></li>
              <li><a href="https://maps.app.goo.gl/oxyvAfhhv85sS1xp6?g_st=ipc" target="_blank" rel="noreferrer">Office 210, Leven Square Mall, New Cairo</a></li>
            </ul>
          </div>
        </div>
        <p className="footer-copy">© {new Date().getFullYear()} HD Smart Glass Egypt. All rights reserved.</p>
      </footer>
    </BrowserRouter>
  );
}
