import { useEffect, useState } from "react";
import { about, education, experience, impact, profile, projects, stack, work } from "../data/site";
import { Arrow, Cap, Clock, Code, Copy, GitHub, LinkedIn, Mail, Pin } from "./Icons";

function useClock() {
  const fmt = () => new Date().toLocaleTimeString("en-US", { timeZone: profile.timeZone, hour: "numeric", minute: "2-digit" });
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Overview() {
  const time = useClock();
  const [copied, setCopied] = useState(false);
  return (
    <section className="grid border-b border-line font-mono text-[13px] sm:grid-cols-2">
      <div className="flex flex-col gap-3 border-line px-5 py-4 sm:border-r sm:border-dashed">
        <div className="flex items-center gap-3">
          <span className="box-icon"><Code size={14} /></span>
          {profile.role} <b className="font-medium">{profile.company}</b>
        </div>
        <div className="flex items-center gap-3">
          <span className="box-icon"><Pin size={14} /></span>
          {profile.location}
        </div>
        <div className="flex min-w-0 items-center gap-3">
          <span className="box-icon"><Mail size={14} /></span>
          <a href={`mailto:${profile.email}`} className="truncate hover:text-accent">{profile.email}</a>
          <button
            aria-label="Copy email address"
            onClick={() => {
              navigator.clipboard?.writeText(profile.email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="text-muted hover:text-ink"
          >
            {copied ? <span className="text-xs">copied</span> : <Copy size={14} />}
          </button>
        </div>
      </div>
      <div className="flex flex-col gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="box-icon"><Clock size={14} /></span>
          {time} <span className="text-muted">// {profile.timeZoneLabel}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="box-icon"><Cap size={14} /></span>
          {profile.degree}
        </div>
        {profile.openToWork && (
          <div className="flex items-center gap-3">
            <span className="mx-[9px] h-2.5 w-2.5 rounded-full bg-teal" />
            <span className="text-teal">{profile.openToWorkText}</span>
          </div>
        )}
      </div>
    </section>
  );
}

export function Socials() {
  const links = [
    { href: profile.github, label: "GitHub", icon: <GitHub size={18} /> },
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedIn size={18} /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail size={18} /> },
  ];
  return (
    <section id="contact" className="flex items-center gap-2.5 border-b border-line px-5 py-3.5">
      {links.map((l) => (
        <a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={l.label} className="flex h-10 w-10 items-center justify-center border border-strong hover:bg-tint">
          {l.icon}
        </a>
      ))}
      <span className="ml-2 font-hand text-xl text-accent">say hi</span>
    </section>
  );
}

export function Impact() {
  return (
    <section className="border-b border-line">
      <h2 className="label border-b border-line px-5 py-3">Impact in production</h2>
      <div className="grid grid-cols-2 md:grid-cols-4">
        {impact.map((m, i) => (
          <div key={m.label} className={`border-line px-5 py-4 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b md:border-b-0" : ""} md:border-r md:last:border-r-0`}>
            <div className="text-3xl font-semibold text-accent">{m.value}</div>
            <div className="mt-1 font-mono text-xs text-muted">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section className="border-b border-line px-5 py-4">
      <h2 className="label mb-3">About</h2>
      <ul className="flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed marker:text-fill">
        {about.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-16 border-b border-line">
      <h2 className="label border-b border-line px-5 py-3">
        Selected work <sup className="text-accent">({work.length})</sup>
      </h2>
      <div className="grid sm:grid-cols-2">
        {work.map((w) => (
          <div key={w.title} className="border-b border-line px-5 py-4 sm:odd:border-r">
            <h3 className="font-semibold">{w.title}</h3>
            <p className="mt-1.5 text-sm leading-normal text-muted">{w.text}</p>
          </div>
        ))}
        <div className="flex items-center border-b border-line px-5 py-4">
          <span className="font-hand text-xl text-accent">client work, so no code links</span>
        </div>
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 border-b border-line">
      <h2 className="label border-b border-line px-5 py-3">
        Projects <sup className="text-accent">({projects.length})</sup>
      </h2>
      <ul>
        {projects.map((p) => (
          <li key={p.title} className="flex flex-wrap justify-between gap-2 border-b border-line px-5 py-4 last:border-b-0">
            <div className="min-w-0 flex-1 basis-96">
              <h3 className="font-semibold">
                <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                  {p.title} <Arrow size={14} />
                </a>
              </h3>
              <p className="mt-1 text-sm text-muted">{p.text}</p>
              {p.live && (
                <a href={p.live} target="_blank" rel="noreferrer" className="mt-1.5 inline-block font-mono text-xs text-accent hover:underline">
                  live demo ↗
                </a>
              )}
            </div>
            <span className="self-start bg-tint px-2 py-0.5 font-mono text-xs text-deep">{p.tags}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-16 border-b border-line px-5 py-4">
      <h2 className="label mb-3">Stack</h2>
      <div className="flex flex-col gap-3">
        {stack.map((s) => (
          <div key={s.group} className="flex flex-wrap items-baseline gap-2">
            <span className="w-40 font-mono text-xs text-muted">{s.group}</span>
            <div className="flex flex-1 basis-96 flex-wrap gap-1.5">
              {s.items.map((i) => (
                <span key={i} className="border border-line px-2 py-0.5 text-[13px]">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-line px-5 py-4">
      <h2 className="label mb-3.5">Experience</h2>
      <div className="flex flex-col gap-5">
        {experience.map((e) => (
          <div key={e.company} className="flex gap-3.5">
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center font-semibold ${e.current ? "bg-fill text-on-fill" : "border border-strong"}`}>{e.letter}</span>
            <div className="min-w-0">
              <h3 className="font-semibold">{e.company}</h3>
              <div className="text-sm">{e.role}</div>
              <div className="mt-0.5 font-mono text-xs text-muted">{e.period}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="border-b border-line px-5 py-4">
      <h2 className="label mb-3.5">Education</h2>
      <div className="flex gap-3.5">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-strong font-semibold">{education.letter}</span>
        <div>
          <h3 className="font-semibold">{education.school}</h3>
          <div className="text-sm">{education.degree}</div>
          <div className="mt-0.5 font-mono text-xs text-muted">{education.period}</div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="flex flex-wrap justify-between gap-2 px-5 py-4 font-mono text-xs text-muted">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <span>
        React · Tailwind · Vercel ·{" "}
        <a href="/llms.txt" className="hover:text-accent">llms.txt</a>
      </span>
    </footer>
  );
}
