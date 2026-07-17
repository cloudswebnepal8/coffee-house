import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 md:pt-52 md:pb-32 px-6 md:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.3fr_1fr] gap-16 items-end">
        <div>
          <p className="font-mono text-[13px] uppercase tracking-[0.25em] text-caramel mb-6">
            Open daily · 7am — 6pm
          </p>
          <h1 className="font-display text-[15vw] leading-[0.9] md:text-[6.2vw] text-coffee-950 tracking-tight">
            Slow coffee,
            <br />
            <span className="italic font-normal text-caramel">unhurried</span> mornings.
          </h1>
          <p className="mt-8 max-w-md text-coffee-800/80 text-lg leading-relaxed">
            A small-batch roastery and neighborhood coffee house. We roast in-house,
            pour with care, and keep the tables warm for however long you need them.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
           <Link
  to="/menu"
  className="font-mono text-[13px] uppercase tracking-widest bg-coffee-950 text-cream px-7 py-3.5 hover:bg-caramel transition-colors"
>
  See the Menu
</Link>
            <a href="#visit" className="font-mono text-[13px] uppercase tracking-widest text-coffee-900 border-b border-coffee-900/40 pb-0.5 hover:border-caramel hover:text-caramel transition-colors">
              Get directions
            </a>
          </div>
        </div>

        {/* Signature element: a cup rendered in line-art with rising steam lines */}
        <div className="relative flex justify-center md:justify-end" aria-hidden="true">
          <svg viewBox="0 0 260 300" className="w-40 md:w-56">
            <g stroke="#2B1B12" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M100 15 C95 35 80 40 80 60 C80 75 92 82 105 82 C118 82 130 75 130 60 C130 40 115 35 110 15" opacity="0.55">
                <animate attributeName="d" dur="4.5s" repeatCount="indefinite"
                  values="
                    M100 15 C95 35 80 40 80 60 C80 75 92 82 105 82 C118 82 130 75 130 60 C130 40 115 35 110 15;
                    M100 10 C108 32 118 38 116 58 C114 74 100 84 105 84 C110 84 96 74 94 58 C92 38 92 32 110 10;
                    M100 15 C95 35 80 40 80 60 C80 75 92 82 105 82 C118 82 130 75 130 60 C130 40 115 35 110 15" />
              </path>
              <path d="M75 30 C70 48 58 52 58 68 C58 80 68 86 79 86" opacity="0.35">
                <animate attributeName="d" dur="5s" repeatCount="indefinite"
                  values="
                    M75 30 C70 48 58 52 58 68 C58 80 68 86 79 86;
                    M75 25 C82 45 90 50 88 66 C86 80 74 88 79 88;
                    M75 30 C70 48 58 52 58 68 C58 80 68 86 79 86" />
              </path>

              <path d="M55 110 h150 l-14 130 a18 18 0 0 1 -18 16 H87 a18 18 0 0 1 -18 -16 Z" strokeWidth="2.5" />
              <path d="M205 130 c30 -4 30 46 2 44" strokeWidth="2.5" />
              <line x1="55" y1="110" x2="205" y2="110" strokeWidth="2.5" />

              <path d="M85 145 C110 155 150 150 175 140" opacity="0.4" />
              <path d="M90 175 C112 183 148 180 170 172" opacity="0.4" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
