import React from "react";

export default function Navbar({ onRefresh }) {
  return (
    <header className="hero">
      <div className="hero-overlay">
        <nav className="navbar">
          <div className="navbar-left">
            <div className="navbar-logo">📧</div>
            <div>
              <h2 className="navbar-title">AI Email Dashboard</h2>
              <p className="navbar-subtitle">Real-time Gmail spam intelligence</p>
            </div>
          </div>

          <button className="refresh-btn" onClick={onRefresh}>
            Refresh
          </button>
        </nav>

        <div className="hero-content">
          <p className="hero-badge">Smart Email Intelligence</p>
          <h1 className="hero-heading">Email Classifier Dashboard</h1>
          <p className="hero-text">
            Monitor Gmail messages with live spam detection, clean analytics,
            and a modern AI-powered dashboard.
          </p>
        </div>
      </div>
    </header>
  );
}