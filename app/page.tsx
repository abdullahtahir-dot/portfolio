import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { Background, ScrollProgress } from "@/components/Effects";
import { me } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <Background />
      <ScrollProgress />
      <header className="slide-down fixed inset-x-0 top-0 z-40 bg-paper/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 md:px-12">
          <a href="#" className="font-display text-lg font-bold">{me.name}</a>
          <div className="flex gap-6 text-sm font-semibold">
            <a href="#work" className="hover:underline">Work</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
        </nav>
      </header>
      <Hero />
      <Work />
      <Contact />
      <footer className="bg-ink px-6 pb-10 pt-4 text-center text-sm text-white/50">
        <div className="mb-3 flex justify-center gap-5 text-white/70">
          <a href={me.linkedin} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">LinkedIn</a>
          <a href={me.upwork} target="_blank" rel="noreferrer" className="hover:text-white hover:underline">Upwork</a>
          <a href={`mailto:${me.email}`} className="hover:text-white hover:underline">Email</a>
        </div>
        © {new Date().getFullYear()} {me.name}
      </footer>
    </main>
  );
}
