import React, { useState } from "react";
import "./CodeTabs.css";

const CodeTabs = ({ html, css, js, locked }) => {
  const [tab, setTab] = useState("html");
  const [copied, setCopied] = useState(false);

  const content = { html, css, js: js || "" };
  const langLabel = { html: "index.html", css: "style.css", js: "script.js" };

  const copy = () => {
    navigator.clipboard.writeText(content[tab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="code-tabs">
      <div className="tabs-bar">
        <div className="tabs-left">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
          {Object.keys(langLabel).map((key) => (
            <button
              key={key}
              className={`tab-btn mono ${tab === key ? "active" : ""}`}
              onClick={() => setTab(key)}
            >
              {langLabel[key]}
            </button>
          ))}
        </div>
        <button className="copy-btn mono" onClick={copy} disabled={locked}>
          {locked ? "🔒 Locked" : copied ? "Copied ✓" : "Copy code"}
        </button>
      </div>
      <div className="code-body">
        {locked ? (
          <div className="locked-msg">
            <p>This is a premium page. Unlock it to view and copy the {langLabel[tab]} source.</p>
          </div>
        ) : (
          <pre className="mono"><code>{content[tab] || "// No JS needed for this page"}</code></pre>
        )}
      </div>
    </div>
  );
};

export default CodeTabs;
