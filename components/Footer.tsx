export default function Footer() {
  return (
    <footer className="py-10 text-center border-t border-[var(--surface-border)] text-[var(--muted)] bg-[var(--surface)]">
      © {new Date().getFullYear()} AI Armory. Built for hackathon.
    </footer>
  );
}