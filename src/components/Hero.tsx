import { useState } from "react";
import { profile } from "../data/site";

// A line drawing of how Faiq's AI agents handle a request, in the "engineering drawing" style.
function AgentDiagram() {
  return (
    <svg viewBox="0 0 780 250" className="block h-auto w-full" aria-hidden="true">
      <defs>
        <pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="7" className="stroke-fill" strokeWidth="1.4" />
        </pattern>
      </defs>
      <g fill="none" className="stroke-strong" strokeWidth="1">
        <rect x="20" y="95" width="120" height="56" />
        <rect x="230" y="70" width="170" height="106" fill="url(#hatch)" className="stroke-fill" strokeWidth="1.5" />
        <rect x="490" y="30" width="130" height="44" />
        <rect x="490" y="103" width="130" height="44" />
        <rect x="490" y="176" width="130" height="44" />
        <rect x="680" y="95" width="80" height="56" />
        <path className="draw" d="M140 123 H230 M400 123 H450 V52 H490 M450 125 H490 M450 123 V198 H490 M620 52 H650 V123 H680 M620 125 H680 M620 198 H650 V123" />
        <path d="M230 238 H400 M230 232 V244 M400 232 V244" strokeDasharray="3 3" />
      </g>
      <g className="fill-muted font-mono" fontSize="12">
        <text x="44" y="128">request</text>
        <text x="252" y="118" className="fill-ink" fontSize="13">orchestrator</text>
        <text x="270" y="138" className="fill-ink" fontSize="13">agent</text>
        <text x="512" y="57">RAG search</text>
        <text x="518" y="130">SQL tool</text>
        <text x="514" y="203">voice / TTS</text>
        <text x="694" y="128">answer</text>
        <text x="315" y="235" textAnchor="middle" fontSize="11">tool routing</text>
      </g>
    </svg>
  );
}

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);
  return (
    <section id="top" className="relative border-b border-line">
      <div className="flex items-center gap-2 px-5 pt-2.5 font-mono text-[11px] text-muted">
        <span className="h-px flex-1 bg-line" />
        820
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="px-5 pt-2.5">
        <AgentDiagram />
      </div>
      <p className="absolute right-6 top-10 hidden -rotate-3 font-hand text-xl text-accent sm:block">how my agents answer a question</p>
      <div className="mt-2 flex flex-wrap items-end border-t border-line">
        <div className="pl-5">
          {photoOk ? (
            <img
              src={profile.avatar}
              alt={`Photo of ${profile.name}`}
              width={160}
              height={160}
              onError={() => setPhotoOk(false)}
              className="-mt-10 h-40 w-40 rounded-full border-2 border-fill bg-fill object-cover"
            />
          ) : (
            <div className="-mt-10 flex h-40 w-40 items-center justify-center rounded-full bg-fill font-mono text-3xl text-on-fill">{profile.initials}</div>
          )}
        </div>
        <div className="rise min-w-0 flex-1 basis-80 px-5 py-4">
          <h1 className="text-4xl font-semibold tracking-tight">{profile.name}</h1>
          <p className="mt-2 font-mono text-sm text-muted">{profile.title}</p>
        </div>
      </div>
    </section>
  );
}
