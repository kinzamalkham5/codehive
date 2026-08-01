import React from "react";
import { Link } from "react-router-dom";
import "./PageCard.css";

const PageCard = ({ page }) => {
  const srcDoc = `<html><head><style>html,body{margin:0;transform:scale(0.42);transform-origin:top left;width:238%;pointer-events:none;}${page.css}</style></head><body>${page.html}</body></html>`;

  return (
    <Link to={`/pages/${page.slug}`} className="page-card">
      <div className="card-chrome">
        <span className="dot red" />
        <span className="dot yellow" />
        <span className="dot green" />
        <span className="chrome-tabs mono">
          <span className="chrome-tab active">index.html</span>
          <span className="chrome-tab">style.css</span>
          {page.js ? <span className="chrome-tab">script.js</span> : null}
        </span>
      </div>
      <div className="card-preview">
        <iframe title={page.slug} srcDoc={srcDoc} loading="lazy" tabIndex={-1} />
        {page.isPremium && !page.unlocked && (
          <div className="lock-overlay">
            <span className="lock-icon">🔒</span>
          </div>
        )}
      </div>
      <div className="card-meta">
        <div>
          <h3>{page.title}</h3>
          <p className="mono cat">{page.category}</p>
        </div>
        <span className={`price-badge ${page.isPremium ? "premium" : "free"}`}>
          {page.isPremium ? `$${page.price}` : "Free"}
        </span>
      </div>
    </Link>
  );
};

export default PageCard;
