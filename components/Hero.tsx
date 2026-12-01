"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { me, roles } from "@/lib/data";

const headline = "Your website, your support desk and your billing, handled by one person.";
const words = headline.split(" ");

export default function Hero() {
  const [i, setI] = useState(0);
  const role = roles[i];
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36 md:px-12">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-48 -top-48 h-[36rem] w-[36rem] rounded-full opacity-25 blur-3xl"
        animate={{ backgroundColor: role.color }}
        transition={{ duration: 0.9 }}
      />
      <div className="relative mx-auto max-w-5xl">
        <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-lg text-ink/70">
          {me.name} · {me.location}
        </motion.p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl" aria-label={headline}>
          {words.map((w, idx) => (
            <span key={idx} aria-hidden className="-mb-[0.12em] mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-top">
              <motion.span
                className={`inline-block ${idx >= words.length - 2 ? "gradient-text" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 + idx * 0.07, ease: "easeOut" }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-12">
          <div role="tablist" aria-label="What I do" className="inline-flex flex-wrap gap-1 rounded-full bg-ink/5 p-1">
            {roles.map((r, idx) => (
              <button
                key={r.id}
                role="tab"
                aria-selected={idx === i}
                onClick={() => setI(idx)}
                className="relative rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                {idx === i && (
                  <motion.span layoutId="pill" className="absolute inset-0 rounded-full" style={{ backgroundColor: r.color }} transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                <span className={`relative ${idx === i ? "text-white" : "text-ink/70"}`}>{r.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 min-h-[15rem] max-w-3xl">
            <AnimatePresence mode="wait">
              <motion.div key={role.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                <p className="text-2xl leading-snug md:text-3xl">{role.line}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {role.points.map((p) => (
                    <motion.li key={p} whileHover={{ x: 8 }} transition={{ type: "spring", stiffness: 300 }} className="cursor-default border-l-4 py-1 pl-4" style={{ borderColor: role.color }}>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href={me.upwork} target="_blank" rel="noreferrer" className="rounded-full bg-ink px-6 py-3 font-semibold text-white shadow-lg shadow-ink/20">
              Hire me on Upwork
            </motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} href="#contact" className="rounded-full border-2 border-ink px-6 py-3 font-semibold transition-colors hover:bg-ink hover:text-white">
              Send a message
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
