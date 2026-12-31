"use client";
import { useState } from "react";
import { findAlerts } from "../lib/checks";

const sample = [
  "Failed password for root from 203.0.113.7",
  "Failed password for admin from 203.0.113.7",
  "Failed password for admin from 203.0.113.7",
  "Accepted password for admin from 203.0.113.7"
].join("\n");

export default function LogDemo() {
  const [log, setLog] = useState(sample);
  const alerts = findAlerts(log);
  return (
    <section id="demo" className="section">
      <div className="wrap demo">
        <div>
          <h2>Spot an attack in SSH logs</h2>
          <p className="muted">Edit the log. Three or more failed logins from one address raise an alert, and a later success raises it to critical.</p>
        </div>
        <div>
          <label htmlFor="log">Log lines</label>
          <textarea id="log" className="mono" rows={6} spellCheck={false} value={log} onChange={(e) => setLog(e.target.value)} />
          <div aria-live="polite">
            {alerts.map((a) => (
              <div key={a.ip} className={`result ${a.tone}`}><strong>{a.level}:</strong> {a.text}</div>
            ))}
            {alerts.length === 0 && <div className="result good">No alert for these lines.</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
