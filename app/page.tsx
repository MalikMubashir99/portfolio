import { getContent } from "@/lib/content";
import { profile, education, faq } from "@/lib/data";
import ContactForm from "./ContactForm";
import SceneLoader from "@/components/SceneLoader";
import Motion from "@/components/Motion";

export const revalidate = 3600;

const stats = [
  { n: 2, label: "years of professional experience" },
  { n: 3, label: "backend frameworks" },
  { n: 3, label: "frontend frameworks" },
  { n: 5, label: "programming languages" },
];

export default async function Home() {
  const { experience, projects, skills } = await getContent();
  const firstName = profile.name.split(" ")[0];
  const tech = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Laravel", "ASP.NET Core", "MySQL", "SQL Server", "Firebase", "Tailwind"];
  const links = [
    { name: "LinkedIn", note: "Career profile and network", href: profile.linkedin },
    { name: "WhatsApp", note: "Fastest way to reach me", href: `https://wa.me/${profile.whatsapp}` },
    { name: "Email", note: profile.email, href: `mailto:${profile.email}` },
    ...(profile.github ? [{ name: "GitHub", note: "Repositories and open-source work", href: profile.github }] : []),
  ];

  const json: [string, string][] = [
    ["name", `"${profile.name}"`],
    ["role", `"${profile.title}"`],
    ["location", `"${profile.location}"`],
    ["stack", `["Next.js", "TypeScript", "Node.js", "PostgreSQL"]`],
    ["experience_years", "2"],
    ["open_to_work", String(profile.available)],
  ];

  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name, jobTitle: profile.title,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    email: profile.email, sameAs: [profile.linkedin, ...(profile.github ? [profile.github] : [])],
    knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "ASP.NET Core", "PostgreSQL", "Prisma"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="loader" role="status" aria-label="Loading">
        <div className="loader-name">{profile.name}</div>
        <div className="loader-num">000</div>
        <div className="loader-track"><div className="loader-bar" /></div>
      </div>
      <div className="progress" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <div className="cursor-dot" aria-hidden="true" />
      <SceneLoader />
      <Motion />

      <header className="nav">
        <a href="#top" className="logo">{firstName}</a>
        <nav aria-label="Primary">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#projects">Projects</a>
          <a href="#experience">Experience</a><a href="#education">Education</a><a href="#faq">FAQ</a>
          <a href="#contact" className="hire">Hire me</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero wrap" data-theme data-a="#3B5BFF" data-b="#7DF9FF" data-bg="#070B1A">
          <div className="hero-text">
            <p className="badge"><i /> Available for opportunities</p>
            <h1 data-split>{profile.name} builds web products from database to browser.</h1>
            <p className="lead">{profile.summary}</p>
            <div className="cta">
              <a className="btn" href="#projects">View projects</a>
              <a className="btn ghost" href="#contact">Get in touch</a>
            </div>
          </div>

          <figure className="api glass" data-tilt aria-label="Profile as an API response">
            <figcaption><span className="get">GET</span> /api/mubashir <span className="ok">200 OK</span></figcaption>
            <pre>
              <span className="ln" style={{ ["--i" as string]: 0 }}>{"{"}</span>
              {json.map(([k, v], i) => (
                <span className="ln" key={k} style={{ ["--i" as string]: i + 1 }}>
                  {"  "}<span className="k">"{k}"</span>: <span className="v">{v}</span>{i < json.length - 1 ? "," : ""}
                </span>
              ))}
              <span className="ln" style={{ ["--i" as string]: json.length + 1 }}>{"}"}</span>
            </pre>
          </figure>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...tech, ...tech].map((t, i) => <span key={i}>{t}<i>◆</i></span>)}
          </div>
        </div>

        <section id="about" className="wrap section" data-theme data-a="#3B5BFF" data-b="#A78BFA" data-bg="#0A0A22">
          <h2 data-split>About me</h2>
          <p className="about" data-reveal>
            I'm a full stack developer and software engineer based in Karachi. I design the database, build the API,
            secure it with JWT and role-based access, and ship a responsive interface on top, using React, Next.js,
            Node.js, Laravel or ASP.NET Core depending on what the project needs. I also integrate AI and machine
            learning APIs, and use AI coding tools to move faster without lowering code quality.
          </p>
          <div className="stats" data-stagger>
            {stats.map((s) => (
              <div className="glass stat" key={s.label}>
                <b data-count={s.n}>0</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap section" data-theme data-a="#F97316" data-b="#FFC145" data-bg="#170B05">
          <h2 data-split>Skills and tech stack</h2>
          <dl className="skills" data-stagger>
            {skills.map((g) => (
              <div key={g.name}>
                <dt>{g.name}</dt>
                <dd>{g.items.map((i) => <span key={i}>{i}</span>)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="projects" className="wrap section" data-theme data-a="#06B6D4" data-b="#34D399" data-bg="#04141A">
          <h2 data-split>Selected projects</h2>
          {projects.map((p) => (
            <article className="project glass" key={p.title} data-reveal>
              <div>
                <h3>{p.title}</h3>
                {p.period && <p className="muted">{p.period}</p>}
                <p>{p.summary}</p>
                <ul>{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                {p.url && <p><a className="btn" href={p.url} target="_blank" rel="noreferrer">Open live</a></p>}
              </div>
              <div className="chips" aria-label="Tech stack">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </article>
          ))}
        </section>

        <section id="experience" className="wrap section" data-theme data-a="#7C3AED" data-b="#FF5EA8" data-bg="#0B0720">
          <h2 data-split>Experience</h2>
          <ol className="timeline">
            {experience.map((x) => (
              <li key={x.role} data-reveal>
                <i className="rule" aria-hidden="true" />
                <div className="when">{x.period}<br /><small>{x.location}</small></div>
                <div>
                  <h3>{x.role}, {x.company}</h3>
                  <ul>{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="education" className="wrap section" data-theme data-a="#10B981" data-b="#A3E635" data-bg="#04150F">
          <h2 data-split>Education</h2>
          {education.map((e) => (
            <article className="project glass" key={e.degree} data-reveal>
              <div>
                <h3>{e.degree}</h3>
                <p className="muted">{e.school} · {e.period}</p>
                <p>{e.blurb}</p>
              </div>
              <div className="chips">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </section>

        <section id="faq" className="wrap section" data-theme data-a="#EC4899" data-b="#F9A8D4" data-bg="#170612">
          <h2 data-split>Common questions</h2>
          <div className="faq" data-stagger>
            {faq.map((f) => (
              <details className="glass" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="wrap section contact" data-theme data-a="#3B5BFF" data-b="#FFC145" data-bg="#070B1A">
          <div>
            <h2 data-split>Let's build something</h2>
            <p data-reveal>Open to full-time roles, freelance projects and collaborations. WhatsApp is the fastest way to reach me, or use the form.</p>
            <div className="links" data-stagger>
              {links.map((l) => (
                <a className="glass link" key={l.name} href={l.href} target="_blank" rel="noreferrer">
                  <strong>{l.name}</strong><span>{l.note}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="glass pad" data-reveal><ContactForm /></div>
        </section>
      </main>

      <footer className="wrap foot">© {new Date().getFullYear()} {profile.name}</footer>
    </>
  );
}