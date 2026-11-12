import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-white/50">
      © {new Date().getFullYear()} {profile.name}.
      <br />
      Designed, developed, and continuously improved.
    </footer>
  );
}
