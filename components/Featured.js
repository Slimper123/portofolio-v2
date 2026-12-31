export function Shot({ src, width, height, alt, caption }) {
  return (
    <figure className="shot">
      <a href={src} target="_blank" rel="noreferrer" aria-label={`Open full size: ${caption}`}>
        <img src={src} width={width} height={height} alt={alt} loading="lazy" />
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Links({ live, liveLabel, code }) {
  return (
    <div className="links">
      <a href={live} target="_blank" rel="noreferrer">{liveLabel}</a>
      <a href={code} target="_blank" rel="noreferrer">Source code</a>
    </div>
  );
}

export function KostKu() {
  return (
    <article className="card kostku">
      <div className="diagram">
        <strong>Who can reach what</strong>
        <ul className="roles"><li>Tenant</li><li>Owner</li><li>Admin</li></ul>
        <div className="arrow" aria-hidden="true">&darr;</div>
        <div className="gate">Row Level Security</div>
        <div className="arrow" aria-hidden="true">&darr;</div>
        <div className="data">Listings, bookings, audit logs</div>
      </div>
      <div className="card-body">
        <h3>KostKu: boarding house booking</h3>
        <p><b>Problem.</b> Students need to find and book a room, and each user must only reach their own data.</p>
        <p><b>Built.</b> Three roles on Next.js and Supabase, with Row Level Security enforcing access.</p>
        <p><b>Findings.</b> 10 logged, 4 fixed, the rest documented in SECURITY.md.</p>
        <Links live="https://kostku-delta.vercel.app" liveLabel="Live demo" code="https://github.com/Slimper123/kostku" />
      </div>
      <div className="wide">
        <Shot src="/shots/kostku-search.webp" width={1600} height={948} alt="KostKu search page with budget, type, walking distance and facility filters above four boarding house listings" caption="KostKu: searching for a room near campus" />
      </div>
    </article>
  );
}

export function Android() {
  return (
    <article className="card card-body">
      <h3>Android penetration testing</h3>
      <p><b>Scope.</b> Group project on a dummy banking app, then InsecureBankv2, UnCrackable and JIWA+.</p>
      <p><b>Findings.</b> Weak root detection, a hardcoded credential, client-side controls.</p>
      <p><b>Rating.</b> CVSS v3.1.</p>
    </article>
  );
}

export { Links };
