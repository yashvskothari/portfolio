import { useEffect, useRef, useState } from "react";
import { nav } from "../data";
import { useActiveSection } from "../hooks";
import { ArrowUp, Close, Menu } from "./icons";

const ids = nav.map(([id]) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [topBtn, setTopBtn] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const active = useActiveSection(ids);

  // Scroll progress bar + back-to-top visibility, in one rAF-throttled passive listener.
  useEffect(() => {
    let tick = false;
    const update = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
      setTopBtn(h.scrollTop > 400);
      tick = false;
    };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div ref={bar} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-emerald-500 to-emerald-200" />

      <header className="fixed inset-x-0 top-3 z-50 mx-auto w-[94%] max-w-6xl">
        <nav className="glass flex items-center justify-between px-5 py-3" aria-label="Main">
          <a href="#home" aria-label="Go to home section" className="text-xl font-bold text-emerald-300">
            YK.
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className={`rounded-full px-4 py-1.5 text-sm transition ${
                    active === id ? "bg-emerald-300/15 text-emerald-200" : "text-white/70 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="text-2xl text-white md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </nav>

        {open && (
          <ul className="glass mt-2 flex flex-col p-2 md:hidden">
            {nav.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-sm ${
                    active === id ? "bg-emerald-300/15 text-emerald-200" : "text-white/80"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {topBtn && (
        <a
          href="#home"
          aria-label="Back to top"
          className="glass fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center text-lg text-emerald-300 transition hover:bg-white/10"
        >
          <ArrowUp />
        </a>
      )}
    </>
  );
}
