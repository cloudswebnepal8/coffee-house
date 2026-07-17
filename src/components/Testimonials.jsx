const words = [
  {
    quote: 'The cardamom bun alone is worth the trip across town. I bring my laptop and stay for hours.',
    name: 'R. Odom',
  },
  {
    quote: 'Best pour-over in the neighborhood, and the staff actually remember your order.',
    name: 'J. Nakamura',
  },
  {
    quote: 'It smells like a roastery because it is one. You can taste the difference.',
    name: 'M. Alvarez',
  },
]

export default function Testimonials() {
  return (
    <section id="words" className="px-6 md:px-10 py-24 md:py-32 bg-cream border-y border-coffee-900/10">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-caramel mb-16">In their words</p>
        <div className="grid md:grid-cols-3 gap-12">
          {words.map((w, i) => (
            <figure key={i} className="flex flex-col">
              <span className="font-display text-5xl text-caramel/40 leading-none mb-4">"</span>
              <blockquote className="font-display text-xl md:text-2xl italic text-coffee-950 leading-snug flex-1">
                {w.quote}
              </blockquote>
              <figcaption className="font-mono text-[12px] uppercase tracking-widest text-coffee-800/60 mt-6 border-t border-coffee-900/15 pt-4">
                {w.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
