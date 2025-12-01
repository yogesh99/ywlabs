import { useState } from "react";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import AISection from "./components/AISection";
import Contact from "./components/Contact";
import Separator from "./components/Separator";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      {/* HEADER */}

      <header className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-wide">
            {" "}
            <a href="#" className="hover:text-white">
              YWLabs{" "}
              <div className="text-blue-400 text-xs">By Yogesh Waradkar</div>
            </a>
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#skills" className="hover:text-white">
              Skills
            </a>
            <a href="#projects" className="hover:text-white">
              Projects
            </a>
            <a href="#ai" className="hover:text-white">
              AI Work
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-200 text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu Panel */}
        {open && (
          <div className="md:hidden bg-white/10 backdrop-blur-xl border-t border-white/10 px-6 py-4 space-y-4 text-gray-200">
            <a href="#skills" onClick={() => setOpen(false)} className="block">
              Skills
            </a>
            <a
              href="#projects"
              onClick={() => setOpen(false)}
              className="block"
            >
              Projects
            </a>
            <a href="#ai" onClick={() => setOpen(false)} className="block">
              AI Work
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="block">
              Contact
            </a>
          </div>
        )}
      </header>

      {/* MAIN CONTENT */}
      <main className="pt-24">
        <Hero />
        <Separator />
        <Skills />
        <Separator />
        <Projects />
        <Separator />
        <AISection />
        <Separator />
        <Contact />
      </main>

      {/* FOOTER */}
      <footer className="mt-20 py-10 text-center bg-white/5 backdrop-blur-xl border-t border-white/10 text-gray-400">
        <p className="text-sm">
          © {new Date().getFullYear()} Yogesh Waradkar - Built with React +
          Tailwind v4
        </p>

        <div className="mt-4 flex justify-center gap-6 text-gray-300 text-lg">
          <a
            href="https://github.com/yogesh99"
            target="_blank"
            className="hover:text-white"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/yogesh-w-68a9161a"
            target="_blank"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a href="#contact" className="hover:text-white">
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
