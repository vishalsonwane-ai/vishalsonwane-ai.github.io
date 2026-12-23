"use client";

import { motion, useInView } from "motion/react";
import { Fragment, useEffect, useRef, useState } from "react";
import { flow, modules, platform, type Module } from "@/data/platform";
import { useStill } from "./MotionPreference";
import { SectionHeading } from "./SectionHeading";
import { SpotlightCard } from "./SpotlightCard";
import { Down, Outward } from "./icons";

/** A run that moves along the steps of a workflow while it is on the screen. */
function Flow() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.4 });
  const still = useStill();
  const [at, setAt] = useState(0);
  const running = seen && !still;
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setAt((n) => (n + 1) % (flow.length + 1)), 1000);
    return () => clearInterval(t);
  }, [running]);
  const on = (i: number) => !running || i <= at;
  return (
    <div ref={ref} className="dots rounded-lg border border-line bg-ink/60 p-4">
      <ol aria-label="Example of a workflow" className="flex flex-col sm:flex-row sm:items-center">
        {flow.map((s, i) => (
          <Fragment key={s.name}>
            {i > 0 && (
              <li aria-hidden className="ml-6 h-4 w-px bg-line sm:ml-0 sm:h-px sm:w-auto sm:min-w-2 sm:flex-1">
                <span className={`block size-full bg-live transition-opacity duration-500 ${on(i) ? "opacity-100" : "opacity-0"}`} />
              </li>
            )}
            <li className={`rounded-lg border bg-card px-3 py-2.5 transition-colors duration-500 sm:w-[17.5%] ${on(i) ? "border-live/60" : "border-line"}`}>
              <span className="flex items-center gap-2 text-sm font-medium leading-tight">
                <span aria-hidden className={`size-1.5 shrink-0 rounded-full transition-colors duration-500 ${on(i) ? "bg-live" : "bg-slate-600"}`} />{s.name}
              </span>
              <span className="mt-1 block font-mono text-[11px] leading-snug text-soft">{s.hint}</span>
            </li>
          </Fragment>
        ))}
      </ol>
      <p className="mt-3 text-xs text-soft">My simplified drawing, not a screen from the product.</p>
    </div>
  );
}

function Card({ module: m, order, wide }: { module: Module; order: number; wide: boolean }) {
  return (
    <motion.li className={`min-w-0 ${wide ? "md:col-span-2" : ""}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.5, delay: (order % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}>
      <SpotlightCard className="h-full">
        <article aria-labelledby={`m-${m.id}`} className="flex h-full flex-col p-5 sm:p-6">
          <h3 id={`m-${m.id}`} className="text-xl font-semibold tracking-tight">{m.name}</h3>
          <p className="mt-2 leading-relaxed text-soft">{m.does}</p>
          {wide && <div className="mt-5"><Flow /></div>}
          <p className="mt-5 border-l-2 border-live pl-3.5 leading-relaxed"><span className="block font-mono text-xs text-live">What I built</span>{m.mine}</p>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-6">
            <p className="flex items-baseline gap-2.5"><span className="font-mono text-2xl font-medium tracking-tight text-live">{m.value}</span><span className="max-w-[11rem] text-sm leading-snug text-soft">{m.label}</span></p>
            <ul aria-label="Technology" className="flex flex-wrap gap-1.5 font-mono text-xs text-soft">
              {m.tools.map((t) => <li key={t} className="rounded border border-line px-2 py-1">{t}</li>)}
            </ul>
          </div>
        </article>
      </SpotlightCard>
    </motion.li>
  );
}

export function Platform() {
  return (
    <section id="platform" tabIndex={-1} className="border-t border-line/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeading number="02" title="The platform I build">
          Kanverse Agent Studio is where companies create, connect, run and monitor their own AI agents. I work on it with the Kanverse team at Jade Global. These are its main parts, and what I built in each.
        </SectionHeading>
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m, i) => <Card key={m.id} module={m} order={i} wide={i === 0} />)}
          <li className="flex min-w-0 flex-col justify-between gap-6 rounded-xl border border-line bg-card p-5 sm:p-6 md:col-span-2 lg:col-span-2">
            <div>
              <h3 className="text-xl font-semibold tracking-tight">Agents built on it</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-soft">I also use the platform to build agents, such as ProcureAI for Oracle NetSuite and a purchasing agent for SAP.</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              <a href="#projects" className="inline-flex min-h-10 items-center gap-1.5 text-live hover:underline">See the agents <Down /></a>
              <a href={platform.link} target="_blank" rel="noopener" className="inline-flex min-h-10 items-center gap-1.5 text-live hover:underline">Kanverse’s product page <Outward /></a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
