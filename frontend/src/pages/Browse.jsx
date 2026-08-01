import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../api/axios.js";
import PageCard from "../components/PageCard.jsx";
import "./Browse.css";

const Browse = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pages, setPages] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const category = searchParams.get("category") || "all";
  const premium = searchParams.get("premium") || "";

  useEffect(() => {
    api.get("/pages/categories").then((res) => setCategories(res.data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== "all") params.category = category;
    if (premium) params.premium = premium;
    if (search) params.search = search;
    api
      .get("/pages", { params })
      .then((res) => setPages(res.data.pages))
      .finally(() => setLoading(false));
  }, [category, premium, search]);

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value === "all" || value === "") next.delete(key);
    else next.set(key, value);
    setSearchParams(next);
  };

  return (
    <div className="container browse">
      <div className="browse-head">
        <h1>Browse the library</h1>
        <p>{loading ? "Loading…" : `${pages.length} page${pages.length === 1 ? "" : "s"} found`}</p>
      </div>

      <div className="browse-controls">
        <input
          className="search-input"
          placeholder="Search pages, tags, categories…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={category} onChange={(e) => updateParam("category", e.target.value)}>
          <option value="all">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <div className="tier-toggle">
          <button className={premium === "" ? "active" : ""} onClick={() => updateParam("premium", "")}>All</button>
          <button className={premium === "false" ? "active" : ""} onClick={() => updateParam("premium", "false")}>Free</button>
          <button className={premium === "true" ? "active" : ""} onClick={() => updateParam("premium", "true")}>Premium</button>
        </div>
      </div>

      {!loading && pages.length === 0 && (
        <p className="empty">No pages match that filter yet — try a different search or category.</p>
      )}

      <div className="page-grid">
        {pages.map((p) => (
          <PageCard key={p._id} page={p} />
        ))}
      </div>
    </div>
  );
};

export default Browse;
