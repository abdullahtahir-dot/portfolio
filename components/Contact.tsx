"use client";
import { useState } from "react";
import { me } from "@/lib/data";

export default function Contact() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${name}`);
    window.location.href = `mailto:${me.email}?subject=${subject}&body=${encodeURIComponent(msg)}`;
  };
  const links = [
    { label: "Email", href: `mailto:${me.email}`, text: me.email },
    { label: "Upwork", href: me.upwork, text: "View my profile" },
  ];
  const field = "mt-2 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 outline-none transition focus:border-ink";
  return (
    <section id="contact" className="bg-ink px-6 py-24 text-white md:px-12">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">Tell me what you need</h2>
          <p className="mt-5 text-lg text-white/75">A website, a support team member or help with billing. Send a message and I will reply with next steps.</p>
          <ul className="mt-8 space-y-4">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="group block">
                  <span className="text-sm text-white/60">{l.label}</span>
                  <span className="block text-xl font-semibold underline-offset-4 group-hover:underline">{l.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={send} className="rounded-3xl bg-paper p-6 text-ink">
          <label className="block font-semibold">
            Your name
            <input required value={name} onChange={(e) => setName(e.target.value)} className={field} />
          </label>
          <label className="mt-5 block font-semibold">
            What do you need?
            <textarea required rows={5} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
          </label>
          <button className="mt-6 w-full rounded-full bg-ink px-6 py-3 font-semibold text-white transition hover:bg-ink/85">Send by email</button>
        </form>
      </div>
    </section>
  );
}
