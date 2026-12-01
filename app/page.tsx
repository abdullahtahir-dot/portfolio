import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Contact from "@/components/Contact";
import { me } from "@/lib/data";

export default function Home() {
  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-10 bg-paper/80 backdrop-blur">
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
      <footer className="bg-ink px-6 pb-10 text-center text-sm text-white/50">© {new Date().getFullYear()} {me.name}</footer>
    </main>
  );
}
