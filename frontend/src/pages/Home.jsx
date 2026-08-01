import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios.js";
import PageCard from "../components/PageCard.jsx";
import "./Home.css";

const CODE_LINES = [
  "<button class=\"btn-primary\">",
  "  Ship it today",
  "</button>",
];

const Home = () => {
  const [typed, setTyped] = useState("");
  const [pages, setPages] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const full = CODE_LINES.join("\n");
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(timer);
    }, 35);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    api.get("/pages").then((res) => {
      setPages(res.data.pages.filter((p) => p.featured).slice(0, 6));
      setCategories([...new Set(res.data.pages.map((p) => p.category))].slice(0, 8));
    }).catch(() => {});
  }, []);

  return (
    <div>
      <section className="hero container">
        <div className="hero-copy">
          <span className="tag-pill">100+ pages &middot; MERN powered</span>
          <h1>
            Frontend pages,
            <br />
            <span className="accent">ready to ship.</span>
          </h1>
          <p className="hero-sub">
            Browse real HTML, CSS and JS templates &mdash; landing pages, dashboards, auth flows and more.
            Preview live, copy the code, unlock premium builds with Stripe or JazzCash/Easypaisa.
          </p>
          <div className="hero-actions">
            <Link to="/browse" className="btn btn-primary">Browse the library</Link>
            <Link to="/browse?premium=true" className="btn btn-ghost">See premium pages</Link>
          </div>
          <div className="hero-stats">
            <div><strong>25+</strong><span>pages live</span></div>
            <div><strong>15</strong><span>free templates</span></div>
            <div><strong>10</strong><span>premium builds</span></div>
          </div>
        </div>
        <div className="hero-editor">
          <div className="editor-chrome">
            <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            <span className="mono editor-tab">component.html</span>
          </div>
          <pre className="editor-body mono">
            <code>{typed}<span className="cursor">|</span></code>
          </pre>
        </div>
      </section>

      {categories.length > 0 && (
        <section className="container category-strip">
          {categories.map((c) => (
            <Link key={c} to={`/browse?category=${encodeURIComponent(c)}`} className="cat-chip mono">
              {c}
            </Link>
          ))}
        </section>
      )}

      {pages.length > 0 && (
        <section className="container featured">
          <div className="section-head">
            <h2>Featured pages</h2>
            <Link to="/browse" className="see-all">See all →</Link>
          </div>
          <div className="page-grid">
            {pages.map((p) => (
              <PageCard key={p._id} page={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
