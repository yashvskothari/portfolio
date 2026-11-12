/** Static blurred green orbs behind everything: this is what the glass panels blur. */
export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] animate-drift rounded-full bg-emerald-500/25 blur-[120px] will-change-transform" />
      <div className="absolute -right-40 top-1/3 h-[28rem] w-[28rem] animate-drift-slow rounded-full bg-teal-400/15 blur-[120px] will-change-transform" />
      <div className="absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] animate-drift rounded-full bg-green-300/10 blur-[120px] will-change-transform" />
    </div>
  );
}
