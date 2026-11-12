import { useEffect, useRef, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One shared observer: adds the "in" class once an element scrolls into view. */
let io: IntersectionObserver | undefined;
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    io ??= new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io!.unobserve(e.target);
          }
        }),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io?.unobserve(el);
  }, []);
  return ref;
}

/** Tiny typewriter effect (replaces Typed.js). */
export function useTyped(words: string[], type = 70, back = 45, hold = 1500) {
  const [text, setText] = useState(reduced() ? words[0] : "");
  useEffect(() => {
    if (reduced()) return;
    let w = 0, c = 0, del = false, t = 0;
    const tick = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let d = del ? back : type;
      if (!del && c === word.length) { del = true; d = hold; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; d = 300; }
      t = window.setTimeout(tick, d);
    };
    t = window.setTimeout(tick, type);
    return () => clearTimeout(t);
  }, [words, type, back, hold]);
  return text;
}

/** Highlights the nav link of the section currently in view (scroll spy). */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}
