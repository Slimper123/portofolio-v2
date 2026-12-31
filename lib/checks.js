// Simplified demo rules. The full PhishCheck app has its own rule set.
export function checkUrl(raw) {
  const text = raw.trim();
  const empty = (label) => ({ label, score: 0, reasons: [], tone: "none" });
  if (!text) return empty("Paste a link to check it");

  let url;
  try {
    url = new URL(text.includes("://") ? text : `https://${text}`);
  } catch {
    return empty("This is not a valid link");
  }

  const reasons = [];
  let score = 0;
  const add = (points, why) => {
    score += points;
    reasons.push(`+${points} ${why}`);
  };
  if (url.protocol === "http:") add(20, "No HTTPS");
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(url.hostname)) add(30, "The address is a bare IP number");
  if (url.username) add(30, "Text before @ hides the real destination");
  if (url.hostname.includes("xn--")) add(25, "Look-alike characters in the domain");
  if (url.hostname.split(".").length > 4) add(15, "Many subdomains");
  if (/login|verify|secure|update|account/i.test(text)) add(15, "Urgent or account wording");
  score = Math.min(score, 100);

  if (score >= 60) return { label: "High risk", score, reasons, tone: "bad" };
  if (score >= 25) return { label: "Be careful", score, reasons, tone: "warn" };
  return { label: "No sign found by these rules", score, reasons, tone: "good" };
}

// Three or more failures from one address is a warning; a later success is critical.
export function findAlerts(log) {
  const seen = new Map();
  for (const line of log.split("\n")) {
    const match = line.match(/(Failed|Accepted) password for (\S+) from (\S+)/);
    if (!match) continue;
    const [, result, user, ip] = match;
    const entry = seen.get(ip) ?? { fails: 0, breached: "" };
    if (result === "Failed") entry.fails += 1;
    else if (entry.fails >= 3) entry.breached = user;
    seen.set(ip, entry);
  }
  return [...seen]
    .filter(([, entry]) => entry.fails >= 3)
    .map(([ip, entry]) =>
      entry.breached
        ? { ip, level: "Critical", tone: "bad", text: `${ip} failed ${entry.fails} times, then logged in as ${entry.breached}.` }
        : { ip, level: "Warning", tone: "warn", text: `${ip} failed to log in ${entry.fails} times.` }
    );
}
