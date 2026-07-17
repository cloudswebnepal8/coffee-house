export default function Footer() {
  return (
    <footer className="px-6 md:px-10 py-10 bg-coffee-950 text-cream/60">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg text-cream">
          Ember <span className="text-caramel-light">&</span> Ash
        </p>
        <p className="font-mono text-[11px] uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Ember & Ash Coffee House
        </p>
      </div>
    </footer>
  )
}
