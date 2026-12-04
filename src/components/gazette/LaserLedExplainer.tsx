"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Rise } from "./Parallax";

/**
 * LIVDOR's "Laser and LED, explained" as something to play with rather than only read:
 * the two kinds of light side by side, the three specifications to compare, and the
 * weekly routine. Every figure is from Adam Bond's written answers of 12 November 2026.
 * It explains the technology and makes no claim about results.
 */

const MODES = {
  laser: {
    label: "Laser",
    line: "Lasers produce a more focused, directional beam of light.",
    like: "Like a focused beam.",
  },
  led: {
    label: "LED",
    line: "LEDs produce light that spreads out more widely.",
    like: "Like a normal torch.",
  },
} as const;
type Mode = keyof typeof MODES;

function Beam({ mode }: { mode: Mode }) {
  const laser = mode === "laser";
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label={`${MODES[mode].label}: ${MODES[mode].line}`}>
      <defs>
        <linearGradient id="ll-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--pf-accent)" stopOpacity="0.95" />
          <stop offset="1" stopColor="var(--pf-accent)" stopOpacity="0.08" />
        </linearGradient>
        <radialGradient id="ll-spot" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="var(--pf-accent)" stopOpacity="0.9" />
          <stop offset="1" stopColor="var(--pf-accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* The diodes. */}
      {[110, 200, 290].map((x) => (
        <g key={x}>
          <rect x={x - 13} y="22" width="26" height="22" rx="4" fill="var(--pf-paper)" opacity="0.92" />
          <circle cx={x} cy="48" r="5" fill="var(--pf-accent)" />
          {/* The light: a narrow column for a laser, a widening cone for an LED. */}
          <polygon
            className="laser-led-beam"
            points={laser ? `${x - 4},52 ${x + 4},52 ${x + 7},246 ${x - 7},246` : `${x - 5},52 ${x + 5},52 ${x + 78},246 ${x - 78},246`}
            fill="url(#ll-beam)"
          />
          <ellipse className="laser-led-beam" cx={x} cy="250" rx={laser ? 14 : 86} ry={laser ? 5 : 11} fill="url(#ll-spot)" />
        </g>
      ))}
      {/* The scalp. */}
      <path d="M10,262 Q200,236 390,262" fill="none" stroke="var(--pf-paper)" strokeOpacity="0.55" strokeWidth="2" />
      <text x="200" y="290" textAnchor="middle" fill="var(--pf-paper)" fillOpacity="0.6" fontSize="11" letterSpacing="3" className="mag-caps">
        SCALP
      </text>
    </svg>
  );
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function LaserLedExplainer() {
  const [mode, setMode] = useState<Mode>("laser");
  // Three sessions spread across the week, which the reader can move around.
  const [sessions, setSessions] = useState<number[]>([0, 2, 4]);
  const toggle = (d: number) =>
    setSessions((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : prev.length >= 3 ? [...prev.slice(1), d] : [...prev, d]));

  return (
    <div className="bg-[var(--pf-ink)] px-5 py-20 text-[var(--pf-paper)] sm:px-10 md:py-28">
      <div className="mx-auto max-w-7xl">
        {/* 1. The two kinds of light. */}
        <Rise>
          <p className="mag-caps text-[9px] opacity-60">See the difference</p>
          <h3 className="mag-didone mt-4 max-w-3xl text-[38px] leading-[1] sm:text-[56px]">The main difference is how the light is delivered.</h3>
        </Rise>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden border border-[var(--pf-paper)]/20 bg-black/25">
              <Beam mode={mode} />
            </div>
          </div>
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="inline-flex w-fit border border-[var(--pf-paper)]/40 p-1" role="tablist" aria-label="Choose a kind of light">
              {(Object.keys(MODES) as Mode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  role="tab"
                  aria-selected={mode === m}
                  onClick={() => setMode(m)}
                  className={cn(
                    "mag-caps h-11 px-6 text-[10px] transition-colors",
                    mode === m ? "bg-[var(--pf-accent)] text-[var(--pf-on-accent)]" : "text-[var(--pf-paper)]/75 hover:text-[var(--pf-paper)]"
                  )}
                >
                  {MODES[m].label}
                </button>
              ))}
            </div>
            <p className="mag-didone text-[28px] italic leading-[1.15] sm:text-[34px]" aria-live="polite">
              &ldquo;{MODES[mode].line}&rdquo;
            </p>
            <p className="mag-serif text-[17px] leading-[1.55] opacity-80">
              {MODES[mode].like} Adam&rsquo;s comparison is &ldquo;the difference between a focused beam and a normal torch&rdquo;. Both can be used in hair
              growth treatments, but they aren&rsquo;t quite the same technology.
            </p>
          </div>
        </div>

        {/* 2. Three specifications to compare. */}
        <Rise className="mt-24">
          <p className="mag-caps text-[9px] opacity-60">Three specifications to compare</p>
          <h3 className="mag-didone mt-4 max-w-3xl text-[38px] leading-[1] sm:text-[56px]">No single number tells the whole story.</h3>
        </Rise>
        <div className="mt-12 grid gap-px bg-[var(--pf-paper)]/20 md:grid-cols-3">
          {/* Wavelength */}
          <div className="flex flex-col gap-5 bg-[var(--pf-ink)] p-6 sm:p-8">
            <p className="mag-caps text-[9px] opacity-60">Wavelength</p>
            <p className="mag-didone text-[64px] leading-none">
              650<span className="text-[26px] italic opacity-70">nm</span>
            </p>
            <div>
              <div className="relative h-2 w-full" style={{ background: "linear-gradient(90deg,#ff7a00 0%,#ff2d1f 45%,#b30012 100%)" }}>
                {/* 630 to 660nm on a 600 to 700nm scale. */}
                <span className="absolute -top-1 h-4 border-x border-[var(--pf-paper)]" style={{ left: "30%", width: "30%" }} />
                <span className="absolute -top-2 h-6 w-0.5 bg-[var(--pf-paper)]" style={{ left: "50%" }} />
              </div>
              <div className="mag-caps mt-2 flex justify-between text-[8px] opacity-55">
                <span>600</span>
                <span>630 to 660 widely studied</span>
                <span>700</span>
              </div>
            </div>
            <p className="mag-serif text-[15px] leading-[1.55] opacity-80">&ldquo;Essentially the colour of the light.&rdquo; LIVDOR uses 650nm.</p>
          </div>
          {/* Power */}
          <div className="flex flex-col gap-5 bg-[var(--pf-ink)] p-6 sm:p-8">
            <p className="mag-caps text-[9px] opacity-60">Power</p>
            <p className="mag-didone text-[64px] leading-none">
              5<span className="text-[26px] italic opacity-70">mW per laser</span>
            </p>
            <div className="flex h-10 items-end gap-1.5" aria-hidden>
              {[5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5].map((_, i) => (
                <span key={i} className="laser-led-pulse w-full bg-[var(--pf-accent)]" style={{ height: "55%", animationDelay: `${i * 0.12}s` }} />
              ))}
            </div>
            <p className="mag-serif text-[15px] leading-[1.55] opacity-80">
              &ldquo;It&rsquo;s not simply a case of more power being better. What matters is delivering the right amount of light over a treatment session.&rdquo;
            </p>
          </div>
          {/* Number of lasers */}
          <div className="flex flex-col gap-5 bg-[var(--pf-ink)] p-6 sm:p-8">
            <p className="mag-caps text-[9px] opacity-60">Number of lasers</p>
            <p className="mag-didone text-[64px] leading-none">272</p>
            <div className="grid grid-cols-[repeat(34,minmax(0,1fr))] gap-[3px]" aria-hidden>
              {Array.from({ length: 272 }, (_, i) => (
                <span key={i} className="laser-led-dot aspect-square rounded-full bg-[var(--pf-accent)]" style={{ animationDelay: `${(i % 34) * 0.05 + Math.floor(i / 34) * 0.08}s` }} />
              ))}
            </div>
            <p className="mag-serif text-[15px] leading-[1.55] opacity-80">
              &ldquo;Important for coverage. How those lasers are positioned and how the light is delivered are equally important.&rdquo;
            </p>
          </div>
        </div>

        {/* 3. The routine. */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Rise className="lg:col-span-5">
            <p className="mag-caps text-[9px] opacity-60">What a home routine looks like</p>
            <h3 className="mag-didone mt-4 text-[38px] leading-[1] sm:text-[56px]">Thirty minutes, three times a week.</h3>
            <p className="mag-serif mt-5 text-[17px] leading-[1.55] opacity-80">
              &ldquo;The biggest thing I always emphasise is consistency. It&rsquo;s a bit like going to the gym.&rdquo; Tap the days to plan a client&rsquo;s week.
            </p>
          </Rise>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-7 gap-2">
              {DAYS.map((d, i) => {
                const on = sessions.includes(i);
                return (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(i)}
                    className={cn(
                      "flex aspect-[3/4] flex-col items-center justify-between border p-2 transition-colors sm:p-3",
                      on ? "border-[var(--pf-accent)] bg-[var(--pf-accent)] text-[var(--pf-on-accent)]" : "border-[var(--pf-paper)]/30 text-[var(--pf-paper)]/70 hover:border-[var(--pf-paper)]"
                    )}
                  >
                    <span className="mag-caps text-[8px] sm:text-[9px]">{d}</span>
                    <span className="mag-didone text-[22px] italic leading-none sm:text-[34px]">{on ? "30" : "·"}</span>
                    <span className="mag-caps text-[7px] sm:text-[8px]">{on ? "min" : "rest"}</span>
                  </button>
                );
              })}
            </div>
            <p className="mag-caps mt-4 text-[9px] opacity-60" aria-live="polite">
              {sessions.length} of 3 sessions planned · {sessions.length * 30} minutes this week, per LIVDOR&rsquo;s instructions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
