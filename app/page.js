import { existsSync } from "node:fs";
import path from "node:path";
import CopyEmail from "../components/CopyEmail";
import LogDemo from "../components/LogDemo";
import ProjectList from "../components/ProjectList";
import RoleView from "../components/RoleView";

const email = "m.rinaldi@binus.ac.id";
const audit = [
  { value: 10, label: "findings logged", tone: "" },
  { value: 4, label: "fixed", tone: "fixed" },
  { value: 6, label: "documented", tone: "open" }
];

export default function Home() {
  // The CV buttons appear only once public/cv.pdf exists at build time.
  const hasCv = existsSync(path.join(process.cwd(), "public", "cv.pdf"));

  const nav = (
    <nav className="nav" aria-label="Main">
      <strong>M. Alif Rinaldi</strong>
      <div>
        <a href="#featured">Featured</a>
        <a href="#all">All projects</a>
        <a href="#demo">Demo</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );

  const actions = (
    <div className="actions">
      <a className="button primary" href="#featured">View findings</a>
      {hasCv && <a className="button" href="/cv.pdf" download="CV_M_Alif_Rinaldi.pdf">Download CV</a>}
    </div>
  );

  const summary = (
    <section className="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Audit summary: KostKu</h2>
      <dl>
        {audit.map((item) => (
          <div key={item.label} className={item.tone}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <div className="bar" aria-hidden="true"><span className="fixed" /><span className="open" /></div>
    </section>
  );

  return (
    <>
      <main>
        <RoleView nav={nav} actions={actions} summary={summary} />
        <ProjectList />
        <LogDemo />
      </main>
      <footer id="contact" className="footer">
        <div className="wrap">
          <h2>Open to internships from February 2027</h2>
          <p>Also open to web development, QA and UI/UX roles.</p>
          <div className="contacts">
            <a href="https://github.com/Slimper123" target="_blank" rel="noreferrer">GitHub</a>
            <a href={`mailto:${email}`}>{email}</a>
            <CopyEmail email={email} />
            <a href="https://linkedin.com/in/m-alif-rinaldi-a34402322" target="_blank" rel="noreferrer">LinkedIn</a>
            {hasCv && <a href="/cv.pdf" download="CV_M_Alif_Rinaldi.pdf">Download CV</a>}
          </div>
        </div>
      </footer>
    </>
  );
}
