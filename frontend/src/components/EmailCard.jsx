import React from "react";

export default function EmailCard({ emailPreview, prediction }) {
  const isSpam = prediction === "SPAM";

  return (
    <div className="email-card">
      <div className="email-header">
        <span className={`badge ${isSpam ? "badge-spam" : "badge-safe"}`}>
          {prediction}
        </span>
      </div>

      <p className="email-text">
        {emailPreview || "No preview available"}
      </p>
    </div>
  );
}