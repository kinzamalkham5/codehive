import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="container" style={{ textAlign: "center", padding: "120px 24px" }}>
    <h1 style={{ fontSize: "3rem", marginBottom: "12px" }}>404</h1>
    <p style={{ color: "var(--muted)", marginBottom: "24px" }}>This page isn't in the library.</p>
    <Link to="/" className="btn btn-primary">Back home</Link>
  </div>
);

export default NotFound;
