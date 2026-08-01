import React from "react";
import "./Footer.css";

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>
        <div className="brand">
          <span className="brand-dot" /> CodeHive
        </div>
        <p className="footer-tag">Real HTML, CSS &amp; JS. Copy it, ship it, own it.</p>
      </div>
      <div className="footer-cols">
        <div>
          <h4>Library</h4>
          <a href="/browse">Browse all</a>
          <a href="/browse?premium=true">Premium pages</a>
        </div>
        <div>
          <h4>Account</h4>
          <a href="/login">Sign in</a>
          <a href="/register">Create account</a>
        </div>
      </div>
    </div>
    <div className="container footer-bottom mono">© 2026 CodeHive. Built with the MERN stack.</div>
  </footer>
);

export default Footer;
