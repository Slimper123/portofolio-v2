"use client";
import { useState } from "react";
import { Android, KostKu } from "./Featured";
import LinkChecker from "./LinkChecker";

const roles = {
  Security: {
    pitch: "I'm looking for an application security or penetration testing internship from February 2027.",
    note: "Ordered for security roles."
  },
  "Web development": {
    pitch: "I'm also open to web development internships from February 2027, and I check my own apps for security holes.",
    note: "Ordered for web development roles."
  }
};

export default function RoleView({ nav, actions, summary }) {
  const [role, setRole] = useState("Security");
  const security = role === "Security";
  const android = <Android key="android" />;
  const phish = <LinkChecker key="phish" />;
  return (
    <>
      <header className="hero">
        <div className="wrap">
          {nav}
          <div className="hero-body">
            <div className="intro">
              <div className="switch" role="group" aria-label="Show work for">
                <span>I&apos;m hiring for</span>
                {Object.keys(roles).map((name) => (
                  <button key={name} type="button" aria-pressed={role === name} onClick={() => setRole(name)}>{name}</button>
                ))}
              </div>
              <h1>I build web apps, then test how they break.</h1>
              <p>
                I&apos;m Alif, a Computer Science student specializing in Cyber Security at BINUS
                University, Jakarta. {roles[role].pitch}
              </p>
              {actions}
            </div>
            {summary}
          </div>
        </div>
      </header>

      <section id="featured" className="section">
        <div className="wrap">
          <h2>Strongest work</h2>
          <p className="muted lead">{roles[role].note}</p>
          <KostKu />
          <div className="pair">{security ? [android, phish] : [phish, android]}</div>
        </div>
      </section>
    </>
  );
}
