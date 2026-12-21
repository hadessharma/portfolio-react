import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiMoon, FiSun, FiTerminal, FiX } from "react-icons/fi";
import ChatWidget from "../ChatWidget/ChatWidget";
import resume from "../../assets/DeepSharma.pdf";

const Terminal = lazy(() => import("../Terminal/Terminal"));

export default function Navbar() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [terminalOpen, setTerminalOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function switchTheme() {
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  }

  return (
    <header className="journal masthead" id="home">
      <Link to="/#home" className="signature" aria-label="Deep Sharma home">&lt;Deep /&gt;_</Link>
      <nav aria-label="Main navigation">
        <Link to="/#about">Experience</Link>
        <NavLink to="/projects">Projects</NavLink>
        <Link to="/#writing">Writing</Link>
        <Link to="/#contact">Contact</Link>
      </nav>
      <div className="tools">
        <a href={resume} target="_blank" rel="noreferrer">Résumé ↗</a>
        <ChatWidget />
        <button aria-label="Open terminal" title="Terminal" onClick={() => {
          setTerminalOpen(true);
          dialog.current?.showModal();
        }}><FiTerminal /></button>
        <button aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={switchTheme}>
          {dark ? <FiSun /> : <FiMoon />}
        </button>
      </div>
      <dialog ref={dialog} aria-label="Developer terminal" onClose={() => setTerminalOpen(false)}>
        <button className="terminal-close" aria-label="Close terminal" onClick={() => dialog.current?.close()}>
          <FiX />
        </button>
        {terminalOpen && <Suspense fallback={<p>Starting terminal…</p>}><Terminal /></Suspense>}
      </dialog>
    </header>
  );
}
