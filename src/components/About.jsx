const stats = [
  { value: '2016', label: 'Roasting since' },
  { value: '6', label: 'Origin countries' },
  { value: '180°', label: 'Roast, celsius' },
]

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-32 bg-coffee-950 text-cream">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-caramel-light mb-6">About us</p>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.05] mb-8">
            We roast small,
            <br />
            so it tastes like <span className="italic text-caramel-light">where it's from.</span>
          </h2>
          <p className="text-cream/70 leading-relaxed max-w-md">
            Ember & Ash started as a single drum roaster in a converted garage. Today we still
            roast in batches small enough to taste every one of them — sourced directly from
            growers in Ethiopia, Colombia, and Sumatra, and turned over every two weeks so
            nothing sits on the shelf too long.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 self-end">
          {stats.map((s) => (
            <div key={s.label} className="border-t border-cream/20 pt-5">
              <div className="font-display text-3xl md:text-4xl text-caramel-light">{s.value}</div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-cream/50 mt-2">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
