"use client";

/**
 * Proppo · Virtual Inventory explainer (route: /product/virtual-inventory).
 * Ported from the design handoff (VirtualInventory.tsx). No extra dependencies.
 * The Cedar Cottages simulator data (rooms and combos) is in ROOMS and LISTINGS below.
 * The FAQ is passed in as `faq` (rendered on the server with FAQPage JSON-LD; copy in lib/faq.js).
 */

import { useCallback, useRef, useState } from "react";
import { useBookCallForm } from "@/hooks/useForm";
import { useAutoAdvance } from "@/hooks/useAutoAdvance";
import { Accent, BTN_PRI, BTN_SEC, HERO_SECTION, HeroBadge, HeroTitle } from "@/components/Explainer";

/* ───────────────────────── Cedar Cottages model ───────────────────────── */

const ROOMS = [
  { id: "m18", name: "Maple 2018", group: "upper" },
  { id: "m19", name: "Maple 2019", group: "upper" },
  { id: "s21", name: "Spruce 2021", group: "upper" },
  { id: "s22", name: "Spruce 2022", group: "upper" },
  { id: "o101", name: "Oak 101", group: "lower" },
  { id: "p102", name: "Pine 102", group: "lower" },
  { id: "o103", name: "Oak 103", group: "lower" },
  { id: "c104", name: "Canopy House", group: "canopy", note: "2 bedrooms, always sold together" },
];

const UPPER = ["m18", "m19", "s21", "s22"];
const LOWER = ["o101", "p102", "o103"];

const LISTINGS = [
  ...ROOMS.map((r) => ({ id: r.id, name: r.name, kind: "room", rooms: [r.id], sub: r.note ?? "Single room" })),
  { id: "v4", name: "Upper Villa", kind: "combo", rooms: UPPER, sub: "4 rooms · terrace & lawn" },
  { id: "v3", name: "Lower Villa", kind: "combo", rooms: LOWER, sub: "3 rooms · valley view" },
  { id: "both", name: "Both Villas", kind: "combo", rooms: [...UPPER, ...LOWER], sub: "Made from the two villa combos" },
  { id: "all", name: "Full Property", kind: "combo", rooms: ROOMS.map((r) => r.id), sub: "Everything · group buyout" },
];

const CHANNELS = ["Airbnb", "Booking.com", "Your website"];

/* ───────────────────────── icons ───────────────────────── */

function Icon({ name, className = "h-5 w-5" }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  switch (name) {
    case "door":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18" /><circle cx="14.5" cy="12" r=".8" fill="currentColor" /></svg>;
    case "stack":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></svg>;
    case "globe":
      return <svg viewBox="0 0 24 24" className={className} {...p}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" /></svg>;
    case "lock":
      return <svg viewBox="0 0 24 24" className={className} {...p}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>;
    case "check":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="m5 12 5 5L20 7" /></svg>;
    case "x":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;
    case "sync":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4" /></svg>;
    case "reset":
      return <svg viewBox="0 0 24 24" className={className} {...p}><path d="M4 12a8 8 0 1 0 3-6.2L4 8M4 4v4h4" /></svg>;
    default:
      return null;
  }
}

/* ───────────────────────── hero illustration ───────────────────────── */

const HERO_STEPS = [
  { booked: [], took: "", label: "Nothing booked yet. Everything is open." },
  { booked: ["r1"], took: "Room 1", label: "A couple books Room 1 on Booking.com. The villa closes, Rooms 2 and 3 stay open." },
  { booked: ["r1", "r2", "r3"], took: "Entire Villa", label: "Or a family books the whole villa on Airbnb. Every room closes on its own." },
];

function HeroScene() {
  const [step, setStep] = useState(0);
  const next = useCallback(() => setStep((s) => (s + 1) % HERO_STEPS.length), []);
  const ref = useAutoAdvance(next, 3200);
  const { booked, took } = HERO_STEPS[step];
  const villaBooked = booked.length === 3;
  const rooms = ["r1", "r2", "r3"];
  const listingState = [
    { name: "Entire Villa", open: booked.length === 0, ch: "Airbnb" },
    { name: "Room 1", open: !booked.includes("r1"), ch: "Booking.com" },
    { name: "Room 2", open: !booked.includes("r2"), ch: "Booking.com" },
    { name: "Room 3", open: !booked.includes("r3"), ch: "Your website" },
  ];

  return (
    <div ref={ref} className="relative rounded-2xl border border-line bg-surface-card p-5 shadow-2xl md:p-7">
      <div className="grid items-center gap-6 sm:grid-cols-[1fr_1fr]">
        <svg viewBox="0 0 260 220" className="w-full" role="img" aria-label="A villa with three rooms">
          <defs>
            <linearGradient id="vi-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#efeaff" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="260" height="220" rx="16" fill="url(#vi-sky)" />
          <path d="M0 150 60 85l40 35 45-55 55 60 60-45v140H0Z" fill="#6840ff" opacity=".08" />
          {[20, 232].map((x) => (
            <g key={x} transform={`translate(${x} 150)`}>
              <path d="M0-48 14-12H-14Z M0-30 18 8H-18Z" fill="#2f7a4f" opacity=".75" />
              <rect x="-2" y="8" width="4" height="10" fill="#5c574d" />
            </g>
          ))}
          <path d="M50 92 130 40l80 52" fill="none" stroke="#211e19" strokeWidth="3" strokeLinejoin="round" />
          <rect x="58" y="90" width="144" height="98" rx="4" fill="#fff" stroke="#211e19" strokeWidth="2.5" />
          {rooms.map((r, i) => {
            const on = booked.includes(r);
            return (
              <g key={r} transform={`translate(${66 + i * 46} 100)`}>
                <rect width="40" height="78" rx="4" fill={on ? "#6840ff" : "#f3f0ff"} style={{ transition: "fill .5s" }} />
                <rect x="9" y="10" width="22" height="18" rx="2" fill={on ? "#fbf8f2" : "#fff"} opacity={on ? 0.35 : 1} />
                <text x="20" y="62" textAnchor="middle" fontSize="11" fontFamily="Inter, sans-serif" fill={on ? "#fbf8f2" : "#5c574d"}>
                  Room {i + 1}
                </text>
              </g>
            );
          })}
          {villaBooked && (
            <rect x="54" y="86" width="152" height="106" rx="6" fill="none" stroke="#6840ff" strokeWidth="3" strokeDasharray="6 5" className="vi-dash" />
          )}
          <rect x="0" y="188" width="260" height="32" fill="#e3ddce" opacity=".5" />
        </svg>

        <div className="flex flex-col gap-2">
          {listingState.map((l) => (
            <div
              key={l.name}
              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                l.name === took ? "border-brand-primary bg-brand-primary/10" : l.open ? "border-line bg-surface-card" : "border-transparent bg-surface-bg opacity-70"
              }`}
            >
              <div>
                <p className={`text-sm font-semibold ${l.open || l.name === took ? "text-ink" : "text-ink-muted line-through"}`}>{l.name}</p>
                <p className="text-[11px] text-ink-muted">on {l.ch}</p>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition-colors duration-500 ${
                  l.name === took ? "bg-brand-primary text-ink-inverse" : l.open ? "bg-[#2f7a4f]/10 text-[#2f7a4f]" : "bg-ink/5 text-ink-muted"
                }`}
              >
                {l.name === took ? "Booked" : l.open ? "Open" : "Closed"}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p key={step} aria-live="polite" className="vi-fade mt-5 rounded-xl bg-surface-bg px-4 py-3 text-center text-sm text-ink-secondary">
        {HERO_STEPS[step].label}
      </p>
    </div>
  );
}

/* ───────────────────────── simulator ───────────────────────── */

function Legend({ className = "" }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-ink-secondary lg:text-[11px] ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-brand-primary" /> Booked as a room
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-sm bg-[#2b1d7a]" /> Booked as part of a combo
      </span>
    </div>
  );
}

function Simulator() {
  const [booked, setBooked] = useState({}); // roomId -> listingId that took it
  const [flash, setFlash] = useState([]);
  const [log, setLog] = useState([]);
  const logId = useRef(0);

  const isOpen = (l) => l.rooms.every((r) => !booked[r]);
  const blockers = (l) => Array.from(new Set(l.rooms.filter((r) => booked[r]).map((r) => ROOMS.find((x) => x.id === r).name)));

  function pushLog(text) {
    const id = ++logId.current;
    setLog((old) => [{ id, text }, ...old].slice(0, 4));
  }

  function cancel(l) {
    const next = { ...booked };
    l.rooms.forEach((r) => {
      if (next[r] === l.id) delete next[r];
    });
    const reopened = LISTINGS.filter((x) => x.id !== l.id && !isOpen(x) && x.rooms.every((r) => !next[r]));
    setBooked(next);
    setFlash([]);
    const stillOpen = LISTINGS.filter((x) => x.rooms.every((r) => !next[r])).length;
    pushLog(`${l.name} cancelled → ${reopened.length} other listing${reopened.length === 1 ? "" : "s"} reopened on ${CHANNELS.join(", ")}. ${stillOpen} open.`);
  }

  function book(l) {
    if (!isOpen(l)) {
      if (l.rooms.every((r) => booked[r] === l.id)) cancel(l);
      return;
    }
    const next = { ...booked };
    l.rooms.forEach((r) => (next[r] = l.id));
    const newlyClosed = LISTINGS.filter((x) => x.id !== l.id && isOpen(x) && x.rooms.some((r) => next[r]));
    setBooked(next);
    setFlash(newlyClosed.map((x) => x.id));
    setTimeout(() => setFlash([]), 1200);
    const stillOpen = LISTINGS.filter((x) => x.rooms.every((r) => !next[r])).length;
    pushLog(`${l.name} booked → ${newlyClosed.length} other listing${newlyClosed.length === 1 ? "" : "s"} closed on ${CHANNELS.join(", ")}. ${stillOpen} still open.`);
  }

  /** a room tile was tapped: cancel whichever booking holds it */
  function tapRoom(roomId) {
    const by = booked[roomId];
    if (by) cancel(LISTINGS.find((l) => l.id === by));
  }

  /** combos get a deeper indigo so they read differently from single rooms */
  const viaCombo = (roomId) => {
    const by = booked[roomId];
    return !!by && LISTINGS.find((l) => l.id === by).kind === "combo";
  };

  function reset() {
    setBooked({});
    setLog([]);
    setFlash([]);
  }

  const roomsBooked = Object.keys(booked).length;
  const openCount = LISTINGS.filter(isOpen).length;

  const block = (title, ids, tall = false) => (
    <div className="rounded-xl border border-line bg-surface-card p-3">
      <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-ink-muted">{title}</p>
      <div className={`grid gap-2 ${ids.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
        {ids.map((id) => {
          const r = ROOMS.find((x) => x.id === id);
          const by = booked[id];
          return (
            <button
              key={id}
              type="button"
              onClick={() => tapRoom(id)}
              title={by ? "Tap to cancel this booking" : undefined}
              className={`relative flex ${tall ? "h-[88px]" : "h-16"} flex-col items-start justify-end overflow-hidden rounded-lg border px-2.5 py-2 text-left transition-all duration-500 ${
                by
                  ? viaCombo(id)
                    ? "border-[#2b1d7a] bg-[#2b1d7a] text-ink-inverse"
                    : "border-brand-primary bg-brand-primary text-ink-inverse"
                  : "cursor-default border-line bg-surface-bg text-ink"
              }`}
            >
              {by && <span className={`vi-ping absolute inset-0 rounded-lg ${viaCombo(id) ? "bg-[#2b1d7a]" : "bg-brand-primary"}`} />}
              <span className="relative flex items-center gap-1.5 text-xs font-semibold">
                <Icon name={by ? "lock" : "door"} className="h-3.5 w-3.5" />
                {r.name}
              </span>
              {by && <span className="relative text-[10px] opacity-80">{by === id ? "Booked on its own" : `via ${LISTINGS.find((l) => l.id === by).name}`}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );

  const mini = (title, ids, cols) => (
    <div className="min-w-0">
      <p className="mb-1 truncate text-[9px] font-semibold uppercase tracking-wider text-ink-muted">{title}</p>
      <div className={`grid gap-1 ${cols}`}>
        {ids.map((id) => {
          const by = booked[id];
          const label = ROOMS.find((x) => x.id === id).name.replace(/^(Maple|Spruce|Oak|Pine) /, "").replace("Canopy House", "104");
          return (
            <button
              key={id}
              type="button"
              onClick={() => tapRoom(id)}
              aria-label={by ? `Cancel the booking holding ${label}` : label}
              className={`relative flex h-7 items-center justify-center overflow-hidden rounded-md text-[10px] font-semibold transition-colors duration-500 ${
                by
                  ? viaCombo(id)
                    ? "bg-[#2b1d7a] text-ink-inverse"
                    : "bg-brand-primary text-ink-inverse"
                  : "cursor-default border border-line bg-surface-card text-ink-secondary"
              }`}
            >
              {by && <span className={`vi-ping absolute inset-0 rounded-md ${viaCombo(id) ? "bg-[#2b1d7a]" : "bg-brand-primary"}`} />}
              <span className="relative">{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
      {/* mobile: compact room map pinned under the site header while the visitor taps listings */}
      <div
        className="sticky z-20 -mx-1 rounded-2xl border border-line bg-surface-card/95 p-3 shadow-lg backdrop-blur lg:hidden"
        style={{ top: "var(--site-header-h, 72px)" }}
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-semibold text-ink">
            Real rooms <span className="font-normal text-ink-muted">· {roomsBooked} of 8 taken</span>
          </p>
          <div className="flex items-center gap-1.5">
            <span className="rounded-full bg-[#2f7a4f]/10 px-2 py-0.5 text-[10px] font-medium text-[#2f7a4f]">{openCount} open</span>
            <button onClick={reset} aria-label="Reset" className="flex h-6 w-6 items-center justify-center rounded-full border border-line text-ink-secondary">
              <Icon name="reset" className="h-3 w-3" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-[4fr_3fr_1.2fr] gap-2">
          {mini("Upper Villa", UPPER, "grid-cols-4")}
          {mini("Lower Villa", LOWER, "grid-cols-3")}
          {mini("Canopy", ["c104"], "grid-cols-1")}
        </div>
        <Legend className="mt-2" />
        <p key={log[0]?.id ?? 0} className="vi-fade mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-ink-secondary">
          <Icon name="sync" className="mt-0.5 h-3 w-3 shrink-0 text-brand-primary" />
          <span className="line-clamp-2">{log[0] ? log[0].text : "Tap a listing below to book it. Tap it again to cancel."}</span>
        </p>
      </div>

      {/* the real rooms (desktop) */}
      <div className="hidden self-start rounded-2xl border border-line bg-surface-bg p-4 md:p-5 lg:block">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="font-semibold text-ink">The real rooms</p>
            <p className="text-xs text-ink-muted">Cedar Cottages, Mashobra · 8 doors with keys</p>
          </div>
          <span className="rounded-full bg-surface-card px-3 py-1 text-xs text-ink-secondary">
            {roomsBooked} of 8 taken
          </span>
        </div>
        <div className="flex flex-col gap-3">
          <Legend />
          {block("Upper Villa", UPPER)}
          <div className="grid grid-cols-[1.6fr_1fr] gap-3">
            {block("Lower Villa", LOWER)}
            {block("Canopy House", ["c104"], true)}
          </div>
        </div>
      </div>

      {/* the listings */}
      <div className="rounded-2xl border border-line bg-surface-card p-3 shadow-lg md:p-5">
        <div className="mb-4 hidden items-center justify-between gap-3 lg:flex">
          <div>
            <p className="font-semibold text-ink">What guests can book</p>
            <p className="text-xs text-ink-muted">Tap to book, tap a booked one to cancel</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#2f7a4f]/10 px-3 py-1 text-xs font-medium text-[#2f7a4f]">{openCount} open</span>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-ink-secondary transition hover:border-brand-primary/40"
            >
              <Icon name="reset" className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {["combo", "room"].map((kind) => (
          <div key={kind} className="mb-3 lg:mb-4">
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink-muted lg:mb-2 lg:text-[11px]">
              {kind === "combo" ? "Combos" : "Single rooms"}
            </p>
            <div className="grid grid-cols-2 gap-1.5 lg:gap-2">
              {LISTINGS.filter((l) => l.kind === kind).map((l) => {
                const open = isOpen(l);
                const takenBySelf = !open && l.rooms.every((r) => booked[r] === l.id);
                const why = blockers(l);
                const combo = l.kind === "combo";
                return (
                  <button
                    key={l.id}
                    onClick={() => book(l)}
                    disabled={!open && !takenBySelf}
                    aria-pressed={takenBySelf}
                    className={`group relative flex items-center justify-between gap-1.5 rounded-xl border px-2.5 py-2 text-left transition-all duration-300 lg:gap-2 lg:px-3 lg:py-2.5 ${
                      open
                        ? combo
                          ? "border-[#2b1d7a]/20 bg-[#2b1d7a]/[0.03] hover:-translate-y-0.5 hover:border-[#2b1d7a]/50 hover:shadow-md"
                          : "border-line bg-surface-card hover:-translate-y-0.5 hover:border-brand-primary/50 hover:shadow-md"
                        : takenBySelf
                          ? combo
                            ? "border-[#2b1d7a] bg-[#2b1d7a]/10"
                            : "border-brand-primary bg-brand-primary/10"
                          : "cursor-not-allowed border-transparent bg-surface-bg"
                    } ${flash.includes(l.id) ? "vi-shake" : ""}`}
                  >
                    <span className="min-w-0">
                      <span className={`block truncate text-[13px] font-semibold lg:text-sm ${open || takenBySelf ? "text-ink" : "text-ink-muted line-through"}`}>
                        {l.name}
                      </span>
                      <span className="block truncate text-[10px] text-ink-muted lg:text-[11px]">
                        {open ? l.sub : takenBySelf ? "Booked · tap to cancel" : `Closed: ${why.slice(0, 2).join(", ")}${why.length > 2 ? ` +${why.length - 2}` : ""} taken`}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-medium lg:px-2 lg:text-[11px] ${
                        open
                          ? combo
                            ? "bg-[#2b1d7a] text-ink-inverse opacity-90 group-hover:opacity-100"
                            : "bg-brand-primary text-ink-inverse opacity-90 group-hover:opacity-100"
                          : takenBySelf
                            ? combo
                              ? "bg-[#2b1d7a] text-ink-inverse"
                              : "bg-brand-primary text-ink-inverse"
                            : "bg-ink/5 text-ink-muted"
                      }`}
                    >
                      {open ? "Book" : takenBySelf ? "Booked ✕" : "Closed"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        <div className="hidden rounded-xl bg-ink px-4 py-3 font-mono text-[11px] leading-relaxed text-ink-inverse/90 lg:block">
          <p className="mb-1 flex items-center gap-1.5 text-ink-inverse/60">
            <Icon name="sync" className="h-3.5 w-3.5" /> Channel sync
          </p>
          {log.length === 0 ? (
            <p className="text-ink-inverse/50">Waiting for a booking…</p>
          ) : (
            log.map((l, i) => (
              <p key={l.id} className={i === 0 ? "vi-fade text-ink-inverse" : "text-ink-inverse/50"}>
                {l.text}
              </p>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── page ───────────────────────── */

const WORDS = [
  { icon: "door", term: "Room", plain: "A real room with a door and a key. You add these once." },
  { icon: "stack", term: "Combo", plain: "A group of rooms sold as one: a full villa, two connecting rooms, the whole property." },
  { icon: "globe", term: "Listing", plain: "What the guest actually books on Airbnb, Booking.com or your website. A room or a combo." },
];

const STEPS = [
  { t: "Add your rooms once", d: "Every real room goes into Proppo with its name, beds and capacity. This is the only place rooms live." },
  { t: "Make combos by picking rooms", d: "Tick the rooms that make up a villa or a family suite. You can even build a big combo from smaller ones, like two villas into the full property." },
  { t: "Connect each listing", d: "Map rooms and combos to Airbnb, Booking.com and your own website. Each one gets its own price and photos." },
  { t: "Proppo does the guarding", d: "The moment any room is taken, every listing that needs it closes for those dates, everywhere. Cancel, and it all opens up again." },
];


export default function VirtualInventory({ faq = null }) {
  const { renderCBForm, CBFComp } = useBookCallForm();

  return (
    <main className="text-ink">
      {CBFComp}
      {/* HERO */}
      <section className={HERO_SECTION}>
        <div className="w_80_90 mx-auto grid items-center gap-12 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <HeroBadge>Virtual Inventory</HeroBadge>
            <HeroTitle>
              Sell the whole villa <Accent>and every room in it.</Accent>
            </HeroTitle>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-secondary">
              Some guests want one room. A family wants the whole villa. A big group wants everything. Put all
              of them on sale at once, and Proppo makes sure the same bed is never sold twice.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#try-it" className={BTN_PRI}>
                Try it with Cedar Cottages
              </a>
              <button type="button" onClick={renderCBForm} className={BTN_SEC}>
                Book a demo
              </button>
            </div>
          </div>
          <HeroScene />
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="bg-surface-card py-12 md:py-24">
        <div className="w_80_90 mx-auto">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">The problem</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              One property, many ways to sell it, <em className="text-brand-primary">one big risk</em>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface-card p-6">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink-secondary">
                <Icon name="x" className="h-3.5 w-3.5" /> Without it
              </p>
              <ul className="space-y-3 text-ink-secondary">
                <li>You list only the whole villa, and lose couples and solo travellers on quiet weeks.</li>
                <li>Or you list only rooms, and families who want privacy go to the villa down the road.</li>
                <li>Or you list both and block dates by hand on every site, until one day you forget and two families turn up for the same villa.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-brand-primary/30 bg-brand-primary/[0.04] p-6">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                <Icon name="check" className="h-3.5 w-3.5" /> With Proppo
              </p>
              <ul className="space-y-3 text-ink-secondary">
                <li>Rooms, villas and the full property are all on sale at the same time.</li>
                <li>Every booking closes only what it has to. The rest stays open and keeps earning.</li>
                <li>Airbnb, Booking.com and your website update on their own. No blocking dates by hand, ever.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WORDS */}
      <section className="bg-surface-bg-alt py-12 md:py-20">
        <div className="w_80_90 mx-auto">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">In plain words</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              Three words, <em className="text-brand-primary">that&apos;s all</em>
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {WORDS.map((w, i) => (
              <div key={w.term} className="vi-rise rounded-2xl border border-line bg-surface-card p-6" style={{ animationDelay: `${i * 120}ms` }}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icon name={w.icon} />
                </div>
                <p className="font-display text-2xl text-ink">{w.term}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{w.plain}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-ink-secondary">
            The rule is simple: <span className="font-semibold text-ink">a listing is open only if every room inside it is free.</span>
          </p>
        </div>
      </section>

      {/* SIMULATOR */}
      <section id="try-it" className="scroll-mt-24 bg-surface-card py-12 md:py-24">
        <div className="w_80_90 mx-auto">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">Try it yourself</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              8 rooms. <em className="text-brand-primary">{LISTINGS.length} things to sell.</em>
            </h2>
            <p className="mt-5 text-ink-secondary">
              This is Cedar Cottages in Mashobra, the property we run ourselves on Proppo: two villas and The Canopy
              House. Book anything and watch what closes, and what stays open.
            </p>
          </div>
          <Simulator />
        </div>
      </section>

      {/* HOW TO SET IT UP */}
      <section className="bg-surface-bg py-12 md:py-24">
        <div className="w_80_90 mx-auto">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">How it works</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              Set it up once, <em className="text-brand-primary">forget about it</em>
            </h2>
          </div>
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <li key={s.t} className="relative rounded-2xl border border-line bg-surface-card p-6">
                <span className="font-display text-4xl text-line-strong">{i + 1}</span>
                <p className="mt-3 font-semibold text-ink">{s.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CASES */}
      <section className="bg-surface-card py-12 md:py-24">
        <div className="w_80_90 mx-auto">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-brand-accent">Running today</p>
            <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
              Real properties, <em className="text-brand-primary">real setups</em>
            </h2>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-line bg-surface-card p-6 md:p-8">
              <p className="text-xs uppercase tracking-widest text-ink-muted">Mashobra, Shimla</p>
              <h3 className="mt-2 font-display text-3xl text-ink">Cedar Cottages</h3>
              <p className="mt-4 text-ink-secondary">
                Two villas and a two bedroom cottage in the cedar forest. Before Proppo it ran on paper. Now one
                calendar can sell single rooms to couples, a full villa to families, both villas to big groups and the
                whole place for company retreats.
              </p>
              <p className="mt-3 text-ink-secondary">
                The Canopy House shows the other side of combos: its two bedrooms open into each other, so it&apos;s set up
                to always sell as one unit and never be split.
              </p>
              <div className="mt-auto grid grid-cols-3 gap-3 pt-6">
                {[
                  ["8", "rooms and units"],
                  ["4", "combos"],
                  ["12", "ways to sell"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-surface-bg p-3 text-center">
                    <p className="font-display text-3xl text-brand-primary">{v}</p>
                    <p className="text-xs text-ink-secondary">{l}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="flex flex-col rounded-2xl border border-line bg-surface-card p-6 md:p-8">
              <p className="text-xs uppercase tracking-widest text-ink-muted">Guwahati, Assam</p>
              <h3 className="mt-2 font-display text-3xl text-ink">Chaliha Hospitality</h3>
              <p className="mt-4 text-ink-secondary">
                Debajit Chaliha runs a six bedroom and a three bedroom home on Airbnb. He found Proppo because of virtual
                inventory: he wanted to sell the full homes and smaller room combinations without juggling
                calendars.
              </p>
              <p className="mt-3 text-ink-secondary">
                Today his 9 rooms sell as 15 different units. Whichever one a guest books, the rest of his
                calendar takes care of itself.
              </p>
              <div className="mt-auto grid grid-cols-3 gap-3 pt-6">
                {[
                  ["9", "real rooms"],
                  ["6", "combos"],
                  ["15", "ways to sell"],
                ].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-surface-bg p-3 text-center">
                    <p className="font-display text-3xl text-brand-primary">{v}</p>
                    <p className="text-xs text-ink-secondary">{l}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {faq}

      {/* CTA */}
      <section className="bg-surface-bg py-12 md:py-24">
        <div className="w_80_90 mx-auto flex max-w-3xl flex-col items-center text-center">
          <h2 className="font-display text-3xl font-medium text-ink md:text-[40px] md:leading-[1.15]">
            Got villas, suites or a full property to sell? <em className="text-brand-primary">Let&apos;s map it.</em>
          </h2>
          <p className="mt-5 text-ink-secondary">
            Tell us your rooms and how you&apos;d like to sell them. We set up the combos and connect your channels for you.
          </p>
          <button type="button" onClick={renderCBForm} className={`${BTN_PRI} mt-8`}>
            Book a demo
          </button>
        </div>
      </section>

    </main>
  );
}
