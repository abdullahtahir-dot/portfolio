"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Tilt } from "@/components/Effects";

const script = [
  { from: "customer", text: "Hi, my order #10482 still hasn't arrived. Where is it?" },
  { from: "agent", text: "Hello Daniel, I'm checking your order now." },
  { from: "agent", text: "It's out for delivery today and will arrive before 6 PM. I've emailed you the tracking link." },
  { from: "customer", text: "Great, thank you for the quick help!" },
];

function ChatDemo() {
  const [n, setN] = useState(0);
  const done = n >= script.length;
  useEffect(() => {
    const t = setTimeout(() => setN((v) => (v >= script.length ? 0 : v + 1)), done ? 3500 : 1500);
    return () => clearTimeout(t);
  }, [n, done]);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-xl shadow-ink/10" aria-label="Animated example of a support chat">
      <div className="flex items-center justify-between border-b border-ink/10 pb-3">
        <div>
          <p className="font-display text-lg font-bold">Order #10482 not delivered yet</p>
          <p className="text-sm text-ink/60">Daniel Brooks · Live chat</p>
        </div>
        <motion.span
          animate={{ backgroundColor: done ? "#d1fae5" : "#dbeafe", color: done ? "#047857" : "#1d4ed8" }}
          className="rounded-full px-3 py-1 text-sm font-semibold"
        >
          {done ? "Solved" : "Open"}
        </motion.span>
      </div>
      <div className="mt-4 flex min-h-[19rem] flex-col gap-3">
        <AnimatePresence>
          {script.slice(0, n).map((m, idx) => (
            <motion.p
              key={idx}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] ${m.from === "agent" ? "self-end bg-ink text-white" : "self-start bg-paper"}`}
            >
              {m.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="px-6 py-24 md:px-12">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-display text-4xl font-bold md:text-5xl">Customer Support Desk</h2>
          <p className="mt-5 text-lg text-ink/80">
            A dashboard where a support team handles live chat and email in one place. It has a ticket inbox with filters, customer details, tags, an action log and live stats.
          </p>
          <p className="mt-4 text-ink/80">I designed and built it, and I also know how the work feels from the agent&apos;s side. That is why the screens are quick to read when the queue is busy.</p>
          <p className="mt-4 text-sm text-ink/60">Demo project with sample data.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <Tilt>
            <ChatDemo />
          </Tilt>
        </Reveal>
      </div>
      <Reveal className="mx-auto mt-16 max-w-5xl overflow-hidden rounded-3xl bg-ink shadow-xl shadow-ink/20">
        <video controls preload="metadata" poster="/support-desk.jpg" className="w-full">
          <source src="/support-desk-demo.mp4" type="video/mp4" />
        </video>
      </Reveal>
    </section>
  );
}
