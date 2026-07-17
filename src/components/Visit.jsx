const hours = [
  ['Mon — Fri', '7:00 — 6:00'],
  ['Saturday', '8:00 — 6:00'],
  ['Sunday', '8:00 — 3:00'],
]

export default function Visit() {
  return (
    <section id="visit" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-caramel mb-6">Visit</p>
          <h2 className="font-display text-4xl md:text-5xl text-coffee-950 mb-8">
            Come sit a while.
          </h2>
          <address className="not-italic text-coffee-800/80 leading-relaxed">
            118 Foundry Street
            <br />
            Riverside District
            <br />
            <a href="tel:+10000000000" className="hover:text-caramel transition-colors">
              (000) 000-0000
            </a>
          </address>

          <a
            href="#top"
            className="mt-8 inline-block font-mono text-[13px] uppercase tracking-widest bg-coffee-950 text-cream px-7 py-3.5 hover:bg-caramel transition-colors"
          >
            Get directions
          </a>
        </div>

        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-caramel mb-6">Hours</p>
          <ul className="divide-y divide-coffee-900/15 border-t border-b border-coffee-900/15">
            {hours.map(([day, time]) => (
              <li key={day} className="flex items-center justify-between py-4">
                <span className="text-coffee-950 font-medium">{day}</span>
                <span className="font-mono text-sm text-coffee-800/70">{time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
