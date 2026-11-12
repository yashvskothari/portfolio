import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../hooks";

export function Reveal({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms`, ...style } as CSSProperties}>
      {children}
    </div>
  );
}

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-[92%] max-w-6xl py-20 md:py-24">
      <Reveal>
        <h2 className="mb-12 text-center text-3xl font-semibold md:text-4xl">
          <span className="bg-gradient-to-r from-white via-emerald-100 to-emerald-300 bg-clip-text text-transparent">
            {title}
          </span>
          <span className="mx-auto mt-3 block h-0.5 w-14 rounded-full bg-emerald-300/70" />
        </h2>
      </Reveal>
      {children}
    </section>
  );
}
