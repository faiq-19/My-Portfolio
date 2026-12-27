import { useEffect, useState } from "react";
import { githubGraph, githubGraphCaption, profile } from "../data/site";

type Day = { date: string; level: number };

const levelClass = ["bg-[rgb(var(--g0))]", "bg-[rgb(var(--g1))]", "bg-[rgb(var(--g2))]", "bg-[rgb(var(--g3))]", "bg-[rgb(var(--g4))]"];

// Generated pattern for "sample" mode: busier on weekdays, lighter on weekends. Captioned as a sample.
function sample(): Day[] {
  const days: Day[] = [];
  let seed = 19;
  for (let i = 0; i < 364; i++) {
    seed = (seed * 9301 + 49297) % 233280;
    const r = seed / 233280;
    const weekend = i % 7 === 0 || i % 7 === 6;
    const x = weekend ? r * 0.6 : r;
    days.push({ date: String(i), level: x < 0.12 ? 0 : x < 0.35 ? 1 : x < 0.65 ? 2 : x < 0.88 ? 3 : 4 });
  }
  return days;
}

export default function GitHubGraph() {
  const [days, setDays] = useState<Day[] | null>(githubGraph === "sample" ? sample() : null);
  const [total, setTotal] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (githubGraph === "file") {
      fetch("/contributions.json")
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d: Day[]) => setDays(d.slice(-364)))
        .catch(() => setFailed(true));
      return;
    }
    if (githubGraph !== "real") return;
    // Free public API that reads the GitHub contributions calendar. No key needed.
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d: { total: Record<string, number>; contributions: Day[] }) => {
        setDays(d.contributions.slice(-364));
        setTotal(Object.values(d.total)[0] ?? null);
      })
      .catch(() => setFailed(true));
  }, []);

  if (githubGraph === "off") return null;

  const weeks: Day[][] = [];
  (days ?? Array.from({ length: 364 }, (_, i) => ({ date: String(i), level: 0 }))).forEach((d, i) => {
    if (i % 7 === 0) weeks.push([]);
    weeks[weeks.length - 1].push(d);
  });

  return (
    <section className="border-b border-line px-5 py-4">
      <h2 className="label mb-3">GitHub contributions</h2>
      <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
        {weeks.map((w, i) => (
          <div key={i} className="grid grid-rows-7 gap-[2px]">
            {w.map((d) => (
              <div key={d.date} title={githubGraph === "real" ? d.date : undefined} className={`aspect-square ${levelClass[d.level] ?? levelClass[0]}`} />
            ))}
          </div>
        ))}
      </div>
      <p className="mt-2.5 font-mono text-[11px] text-muted">
        {(githubGraph === "sample" || githubGraph === "file") && !failed && githubGraphCaption}
        {githubGraph === "file" && failed && "Couldn't load contributions.json."}
        {githubGraph === "real" && !failed && (total !== null ? `${total} contributions in the last year. Source: GitHub.` : "Loading from GitHub…")}
        {githubGraph === "real" && failed && "Couldn't load the graph from GitHub right now."}
      </p>
    </section>
  );
}
