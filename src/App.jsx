import { useState } from "react";
import portrait from "./assets/portrait.jpg";
import resume from "./assets/resume.pdf";
import { awards, email, facts, moreProjects, profiles, projects, research, skills } from "./data";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Research", "#research"],
  ["Contact", "#contact"],
];

const newTab = { target: "_blank", rel: "noopener noreferrer" };

// eslint-disable-next-line react/prop-types
function DownloadCv({ className }) {
  return (
    <a className={className} href={resume} download="Sumaiya_Aftab_CV.pdf">
      Download CV
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap bar">
        <a className="brand" href="#home">Sumaiya Aftab</a>
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "open" : ""} aria-label="Main">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <DownloadCv className="button small" />
      </div>
    </header>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="home" className="wrap hero">
          <div>
            <h1>Sumaiya Aftab</h1>
            <p className="role">Software developer with a research background in AI</p>
            <p className="lead">
              I studied Computer Science and Engineering at AUST, and my final result is pending. I work with my teams
              on web applications, Bengali language AI and tools that help people trust what they see online.
            </p>
            <div className="actions">
              <a className="button" href="#projects">See my projects</a>
              <a className="button line" href="#contact">Contact me</a>
            </div>
            <p className="note">Dhaka, Bangladesh. Open to internships and junior roles, on-site or remote.</p>
          </div>
          <img className="portrait" src={portrait} width="640" height="860" alt="Sumaiya Aftab" />
        </section>

        <section className="strip" aria-label="Highlights">
          <dl className="wrap facts">
            {facts.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="wrap split">
          <h2>About me</h2>
          <div className="prose">
            <p>
              I like work where the details have to be right. In research, that means checking every number against the
              code before sharing it. In web projects, it means building one part, testing it, and then moving on.
            </p>
            <p>
              I have worked on a university job portal, a news verification platform, a food-delivery app and a
              blockchain payment app. I am now looking for a team where I can learn from experienced engineers and
              build software that people use.
            </p>
            <h3>Education</h3>
            <p>
              B.Sc. in Computer Science and Engineering, Ahsanullah University of Science and Technology (AUST), Dhaka.
              November 2022 to December 2026, final result pending.
            </p>
            <h3>Achievements</h3>
            <ul>
              {awards.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section id="skills" className="wrap split">
          <h2>Skills</h2>
          <dl className="skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="wrap">
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name}>
                <img src={p.image} alt={p.alt} loading="lazy" style={{ objectPosition: p.position }} />
                <h3>{p.name}</h3>
                <p className="kind">{p.kind}</p>
                <p>{p.text}</p>
                <p className="tech">{p.tech.join(", ")}</p>
                <p className="links">
                  <a href={p.code} {...newTab}>View code<span className="sr"> for {p.name}</span></a>
                  {p.live && <a href={p.live} {...newTab}>Open the app<span className="sr">: {p.name}</span></a>}
                </p>
              </article>
            ))}
          </div>
          <div className="more">
            {moreProjects.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="tech">{p.tech}</p>
                <p className="links">
                  <a href={p.code} {...newTab}>View code<span className="sr"> for {p.name}</span></a>
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="wrap">
          <h2>Research</h2>
          <ul className="papers">
            {research.map((r) => (
              <li key={r.title}>
                <div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
                <p className="status">
                  <strong>{r.status}</strong>
                  {r.venue}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="contact" className="contact">
          <div className="wrap">
            <h2>Let’s talk</h2>
            <p>For an internship, a junior role or a project, email me and I will reply.</p>
            <a className="mail" href={`mailto:${email}`}>{email}</a>
            <div className="actions">
              <DownloadCv className="button" />
              <a className="button line" href={profiles[0].href} {...newTab}>Message me on LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap foot">
        <p>© {new Date().getFullYear()} Sumaiya Aftab</p>
        <nav aria-label="Profiles">
          {profiles.map((p) => <a key={p.label} href={p.href} {...newTab}>{p.label}</a>)}
        </nav>
      </footer>
    </>
  );
}

export default App;
