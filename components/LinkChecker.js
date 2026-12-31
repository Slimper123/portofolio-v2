"use client";
import { useState } from "react";
import { checkUrl } from "../lib/checks";
import { Links, Shot } from "./Featured";

export default function LinkChecker() {
  const [url, setUrl] = useState("http://secure-login.example.com@203.0.113.7/verify");
  const verdict = checkUrl(url);
  return (
    <article className="card card-body">
      <h3>PhishCheck: phishing detector</h3>
      <p className="muted">Try a simplified version of the rules. Nothing you type is sent.</p>
      <label htmlFor="url">Link to check</label>
      <input id="url" className="mono" type="text" value={url} onChange={(e) => setUrl(e.target.value)} />
      <div className={`result ${verdict.tone}`} aria-live="polite">
        <div className="score"><span>{verdict.label}</span><span>{verdict.score}/100</span></div>
        {verdict.reasons.map((reason) => <div key={reason}>{reason}</div>)}
      </div>
      <Shot src="/shots/phishcheck-history.webp" width={1480} height={339} alt="PhishCheck history page listing a link scored 0 and an OTP scam message scored 85, high risk" caption="PhishCheck: check history in the full version" />
      <Links live="https://phishcheck-nine.vercel.app" liveLabel="Full version" code="https://github.com/Slimper123/phishcheck" />
    </article>
  );
}
