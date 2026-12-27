import { useEffect, useMemo, useRef, useState } from "react";
import { profile } from "../data/site";
import { Half, Search } from "./Icons";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#stack", label: "Stack" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage blocked */
  }
}

type Cmd = { label: string; run: () => void };

function CommandMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const cmds: Cmd[] = useMemo(
    () => [
      ...nav.map((n) => ({ label: `Go to ${n.label}`, run: () => (location.hash = n.href) })),
      { label: "Open resume (PDF)", run: () => window.open(profile.resume, "_blank") },
      { label: "Copy email address", run: () => navigator.clipboard?.writeText(profile.email) },
      { label: "Open GitHub", run: () => window.open(profile.github, "_blank") },
      { label: "Open LinkedIn", run: () => window.open(profile.linkedin, "_blank") },
      { label: "Toggle dark mode", run: toggleTheme },
    ],
    [],
  );
  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    if (open) {
      setQ("");
      setTimeout(() => input.current?.focus(), 0);
    }
  }, [open]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/30 px-4 pt-24" onClick={onClose}>
      <div role="dialog" aria-label="Command menu" className="w-full max-w-md border border-line bg-paper shadow-xl" onClick={(e) => e.stopPropagation()}>
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && list[0]) {
              list[0].run();
              onClose();
            }
          }}
          placeholder="Type a command…"
          aria-label="Search commands"
          className="w-full border-b border-line bg-transparent px-4 py-3 font-mono text-sm outline-none placeholder:text-muted"
        />
        <ul className="max-h-72 overflow-auto py-1">
          {list.map((c) => (
            <li key={c.label}>
              <button
                onClick={() => {
                  c.run();
                  onClose();
                }}
                className="w-full px-4 py-2.5 text-left text-sm hover:bg-tint"
              >
                {c.label}
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="px-4 py-3 text-sm text-muted">No matches</li>}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/90 px-5 py-3.5 backdrop-blur">
      <a href="#top" aria-label="Home" className="flex h-9 w-9 items-center justify-center bg-fill font-mono text-sm font-medium tracking-wider text-on-fill">
        {profile.initials}
      </a>
      <nav aria-label="Sections" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        {nav.map((n) => (
          <a key={n.href} href={n.href} className="hover:text-ink">
            {n.label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-2.5">
        <button onClick={() => setOpen(true)} aria-label="Open command menu" className="flex h-9 items-center gap-2 border border-line px-2.5 font-mono text-xs text-muted hover:text-ink">
          <Search size={14} />
          Ctrl K
        </button>
        <a href={profile.resume} target="_blank" rel="noreferrer" className="flex h-9 items-center bg-btn px-3.5 text-sm font-medium text-on-btn hover:opacity-90">
          Resume
        </a>
        <button onClick={toggleTheme} aria-label="Toggle dark mode" className="flex h-9 w-9 items-center justify-center border border-line hover:bg-tint">
          <Half />
        </button>
      </div>
      <CommandMenu open={open} onClose={() => setOpen(false)} />
    </header>
  );
}
