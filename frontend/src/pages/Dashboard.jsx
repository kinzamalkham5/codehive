import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/axios.js";
import PageCard from "../components/PageCard.jsx";
import Loader from "../components/Loader.jsx";
import "./Dashboard.css";

const Dashboard = () => {
  const { user } = useAuth();
  const [pages, setPages] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    Promise.all([api.get("/pages"), api.get("/payments/my-orders")])
      .then(([pagesRes, ordersRes]) => {
        const unlocked = pagesRes.data.pages.filter((p) => p.unlocked);
        setPages(unlocked);
        setOrders(ordersRes.data.orders);
      })
      .finally(() => setLoading(false));
  }, [user]);

  if (!user) {
    return (
      <div className="container" style={{ padding: "100px 24px", textAlign: "center" }}>
        <p style={{ color: "var(--muted)" }}>Sign in to view your library.</p>
      </div>
    );
  }

  if (loading) return <Loader />;

  return (
    <div className="container dashboard">
      <div className="dash-head">
        <h1>My library</h1>
        <p>{pages.length} unlocked page{pages.length === 1 ? "" : "s"} · {orders.length} order{orders.length === 1 ? "" : "s"}</p>
      </div>

      {pages.length === 0 ? (
        <div className="empty-state">
          <p>You haven't unlocked any premium pages yet.</p>
          <a href="/browse?premium=true" className="btn btn-primary">Browse premium pages</a>
        </div>
      ) : (
        <div className="page-grid">
          {pages.map((p) => <PageCard key={p._id} page={p} />)}
        </div>
      )}

      {orders.length > 0 && (
        <div className="orders">
          <h2>Order history</h2>
          <table>
            <thead><tr><th>Page</th><th>Provider</th><th>Amount</th><th>Status</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{o.page?.title || "—"}</td>
                  <td className="mono">{o.provider}</td>
                  <td>{o.currency === "usd" ? `$${o.amount}` : `Rs ${o.amount}`}</td>
                  <td><span className={`status ${o.status}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
