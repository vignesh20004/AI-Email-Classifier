import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import EmailCard from "./components/EmailCard";
import Charts from "./components/Charts";

const API_URL = "http://127.0.0.1:8000/emails";

export default function App() {
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchEmails();
  }, []);

  const fetchEmails = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(API_URL);
      setEmails(response.data);
    } catch (err) {
      setError("Failed to fetch emails from backend.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const spamCount = emails.filter((item) => item.prediction === "SPAM").length;
  const safeCount = emails.filter((item) => item.prediction === "NOT SPAM").length;

  const filteredEmails = emails.filter(
    (e) =>
      (filter === "ALL" || e.prediction === filter) &&
      e.email_preview.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar onRefresh={fetchEmails} />

      <main className="main-shell">
        <div className="container">
          <section className="stats-premium">
            <div className="premium-card total-card">
              <div className="card-label">Total Emails</div>
              <div className="card-value">{emails.length}</div>
            </div>

            <div className="premium-card spam-card">
              <div className="card-label">Spam</div>
              <div className="card-value">{spamCount}</div>
            </div>

            <div className="premium-card safe-card">
              <div className="card-label">Not Spam</div>
              <div className="card-value">{safeCount}</div>
            </div>
          </section>

          <section className="chart-shell">
            <Charts spam={spamCount} safe={safeCount} />
          </section>

          <section className="toolbar">
            <div className="filter-bar">
              <button
                className={`filter-btn ${filter === "ALL" ? "active all" : ""}`}
                onClick={() => setFilter("ALL")}
              >
                All
              </button>

              <button
                className={`filter-btn ${filter === "SPAM" ? "active spam" : ""}`}
                onClick={() => setFilter("SPAM")}
              >
                Spam
              </button>

              <button
                className={`filter-btn ${filter === "NOT SPAM" ? "active safe" : ""}`}
                onClick={() => setFilter("NOT SPAM")}
              >
                Not Spam
              </button>
            </div>

            <input
              type="text"
              placeholder="Search emails..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </section>

          {loading && <p className="info">Loading emails...</p>}
          {error && <p className="error">{error}</p>}

          <section className="email-list">
            {!loading && !error && filteredEmails.length === 0 && (
              <p className="info">No emails found for the selected filter.</p>
            )}

            {!loading &&
              !error &&
              filteredEmails.map((email, index) => (
                <EmailCard
                  key={index}
                  emailPreview={email.email_preview}
                  prediction={email.prediction}
                />
              ))}
          </section>
        </div>
      </main>
    </div>
  );
}