import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";
import CodeTabs from "../components/CodeTabs.jsx";
import PaymentModal from "../components/PaymentModal.jsx";
import Loader from "../components/Loader.jsx";
import "./PageDetail.css";

const PageDetail = () => {
  const { slug } = useParams();
  const { user } = useAuth();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPayment, setShowPayment] = useState(false);
  const [view, setView] = useState("preview");

  const load = () => {
    setLoading(true);
    api.get(`/pages/${slug}`).then((res) => setPage(res.data.page)).finally(() => setLoading(false));
  };

  useEffect(load, [slug]);

  if (loading) return <Loader />;
  if (!page) return <div className="container"><p>Page not found.</p></div>;

  const srcDoc = `<html><head><style>${page.css}</style></head><body>${page.html}<script>${page.unlocked ? page.js : ""}</script></body></html>`;
  const isLocked = page.isPremium && !page.unlocked;

  return (
    <div className="container page-detail">
      <Link to="/browse" className="back-link mono">← Back to library</Link>

      <div className="detail-head">
        <div>
          <div className="tags">
            {page.tags?.map((t) => <span key={t} className="tag-pill">{t}</span>)}
          </div>
          <h1>{page.title}</h1>
          <p className="desc">{page.description}</p>
        </div>
        <div className="cta-box">
          <span className={`price-badge ${page.isPremium ? "premium" : "free"}`}>
            {page.isPremium ? `$${page.price}` : "Free"}
          </span>
          {isLocked ? (
            <button className="btn btn-primary" onClick={() => (user ? setShowPayment(true) : (window.location.href = "/login"))}>
              {user ? "Unlock this page" : "Sign in to unlock"}
            </button>
          ) : (
            <span className="unlocked-note mono">✓ Full code available below</span>
          )}
        </div>
      </div>

      <div className="view-toggle">
        <button className={view === "preview" ? "active" : ""} onClick={() => setView("preview")}>Live preview</button>
        <button className={view === "code" ? "active" : ""} onClick={() => setView("code")}>Code</button>
      </div>

      {view === "preview" ? (
        <div className="preview-frame">
          <div className="chrome">
            <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
            <span className="mono url-bar">preview / {page.slug}</span>
          </div>
          <iframe title={page.title} srcDoc={srcDoc} />
        </div>
      ) : (
        <CodeTabs html={page.html} css={page.css} js={page.js} locked={isLocked} />
      )}

      {showPayment && (
        <PaymentModal
          page={page}
          onClose={() => setShowPayment(false)}
          onSuccess={() => {
            load();
            setTimeout(() => setShowPayment(false), 900);
          }}
        />
      )}
    </div>
  );
};

export default PageDetail;
