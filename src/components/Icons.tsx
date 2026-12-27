type P = { size?: number };
const base = (size = 16) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export const Code = ({ size }: P) => (<svg {...base(size)}><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></svg>);
export const Pin = ({ size }: P) => (<svg {...base(size)}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>);
export const Mail = ({ size }: P) => (<svg {...base(size)}><rect x="3" y="5" width="18" height="14" /><path d="M3 6l9 7 9-7" /></svg>);
export const Clock = ({ size }: P) => (<svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>);
export const Cap = ({ size }: P) => (<svg {...base(size)}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></svg>);
export const Search = ({ size }: P) => (<svg {...base(size)}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>);
export const Half = ({ size }: P) => (<svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg>);
export const Chat = ({ size }: P) => (<svg {...base(size)}><path d="M4 5h16v11H9l-5 4z" /></svg>);
export const Close = ({ size }: P) => (<svg {...base(size)}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Arrow = ({ size }: P) => (<svg {...base(size)}><path d="M7 17L17 7M9 7h8v8" /></svg>);
export const Copy = ({ size }: P) => (<svg {...base(size)}><rect x="9" y="9" width="11" height="11" /><path d="M5 15V4h11" /></svg>);
export const GitHub = ({ size }: P) => (
  <svg {...base(size)}><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-1-2.5c3 0 6-2 6-5.5a4.5 4.5 0 0 0-1.2-3.1 4 4 0 0 0-.1-3.1s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.9 2.6 5.9 2.9 5.9 2.9a4 4 0 0 0-.1 3.1A4.5 4.5 0 0 0 4.6 9c0 3.5 3 5.5 6 5.5a3 3 0 0 0-1 2.5V21" /></svg>
);
export const LinkedIn = ({ size }: P) => (<svg {...base(size)}><rect x="3" y="3" width="18" height="18" /><path d="M8 10v7M8 7v.5M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>);
