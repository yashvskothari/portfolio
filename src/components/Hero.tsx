import { profile, roles } from "../data";
import { useTyped } from "../hooks";
import { Download, Github, Linkedin, Mail } from "./icons";
import { Reveal } from "./ui";

function Typed() {
  const text = useTyped(roles);
  return (
    <span className="text-emerald-300">
      {text}
      <span className="ml-0.5 animate-pulse">|</span>
    </span>
  );
}

const socials = [
  { href: profile.github, label: "GitHub profile", Icon: Github, ext: true },
  { href: profile.linkedin, label: "LinkedIn profile", Icon: Linkedin, ext: true },
  { href: profile.email, label: "Send an email", Icon: Mail, ext: false },
];

export default function Hero() {
  return (
    <section id="home" className="mx-auto grid min-h-screen w-[92%] max-w-6xl items-center gap-12 pb-16 pt-32 md:grid-cols-[1.2fr_1fr]">
      <Reveal>
        <p className="mb-2 text-lg text-white/70">Hello, I'm</p>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">{profile.name}</h1>
        <h2 className="mt-4 h-9 text-2xl font-medium sm:text-3xl" aria-label={roles.join(", ")}>
          <Typed />
        </h2>
        <p className="mt-6 max-w-xl leading-relaxed text-white/65">
          Software development enthusiast building practical projects, exploring modern technologies, and
          continuously improving technical skills through hands-on learning and real-world experience.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href={profile.resume} download={profile.resumeName} className="btn-glass">
            <Download /> Download Resume
          </a>
        </div>

        <div className="mt-8 flex gap-3 text-xl">
          {socials.map(({ href, label, Icon, ext }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass grid h-12 w-12 place-items-center text-white/80 transition hover:-translate-y-1 hover:text-emerald-300"
            >
              <Icon />
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={150} className="justify-self-center">
        <div className="glass animate-float p-3">
          <img
            src={profile.photo}
            alt="Profile"
            width={400}
            height={400}
            fetchPriority="high"
            decoding="async"
            className="aspect-square w-64 rounded-xl object-cover sm:w-80"
          />
        </div>
      </Reveal>
    </section>
  );
}
