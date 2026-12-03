import { education, projects, skills } from "../data";
import { External, Github } from "./icons";
import { Reveal, Section } from "./ui";

export function About() {
  return (
    <Section id="about" title="About Me">
      <Reveal className="glass mx-auto max-w-4xl space-y-5 p-8 leading-relaxed text-white/70 md:p-10">
        <p>
          Hello! I'm Yashvardhan, an aspiring software developer with a strong interest in Full Stack
          Development, Artificial Intelligence, Data Structures &amp; Algorithms, and Business Intelligence.
        </p>
        <p>
          I enjoy transforming ideas into real-world applications, whether it's developing modern web
          experiences, creating interactive Power BI dashboards, or solving challenging programming problems.
          I believe that continuous learning and hands-on projects are the best ways to grow as an engineer.
        </p>
        <p>
          My current goal is to strengthen my skills in software development, AI, and problem-solving while
          building impactful projects that combine technology, creativity, and data-driven decision making.
        </p>
        <p>
          I love working with web dev technologies like react.js for frontend and node.js for backend. Besides
          these web dev technologies , I also have hands-on experience with SQL, Python and Microsoft PowerBI
          for data analysis.
        </p>
      </Reveal>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((s, i) => (
          <Reveal
            key={s.name}
            delay={(i % 2) * 100}
            className="glass glass-hover p-5"
            style={{ "--w": `${s.level}%` } as React.CSSProperties}
          >
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-medium tracking-tight text-white">{s.name}</h3>
              <span className="rounded-full border border-teal-300/20 bg-teal-400/10 px-2.5 py-0.5 text-xs font-medium text-teal-200">
                {s.level}%
              </span>
            </div>
            <div
              className="h-2 overflow-hidden rounded-full bg-white/[0.08] ring-1 ring-inset ring-white/5"
              role="progressbar"
              aria-valuenow={s.level}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={s.name}
            >
              <div className="bar-fill h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-300 to-cyan-400 shadow-[0_0_12px_rgba(45,212,191,0.35)]" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 100} className="glass glass-hover flex flex-col overflow-hidden">
            <div className="overflow-hidden">
              <img
                src={p.img}
                alt={p.alt}
                width={640}
                height={360}
                loading="lazy"
                decoding="async"
                className="aspect-video w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">{p.desc}</p>
              <div className="mt-5 flex gap-3">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-primary !px-4 !py-2 text-xs">
                    <External /> Live
                  </a>
                )}
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-glass !px-4 !py-2 text-xs">
                  <Github /> GitHub
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="relative mx-auto max-w-3xl space-y-6 border-l border-emerald-300/30 pl-8">
        {education.map((e, i) => (
          <li key={e.title} className="relative">
            <span className="absolute -left-[2.45rem] top-6 h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_14px_2px_rgba(110,231,183,0.6)]" />
            <Reveal delay={i * 100} className="glass glass-hover p-6">
              <h3 className="text-lg font-semibold text-emerald-200">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                {e.lines.map((l, j) => (
                  <span key={j} className="block">{l}</span>
                ))}
              </p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
