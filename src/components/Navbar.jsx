import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const links = [
  { label: "About", href: "/#about", type: "anchor" },
  { label: "Menu", href: "/menu", type: "page" },
  { label: "Words", href: "/#words", type: "anchor" },
  { label: "Visit", href: "/#visit", type: "anchor" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-cream/90 backdrop-blur-sm shadow-[0_1px_0_rgba(43,27,18,0.12)]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">

        <Link
          to="/"
          className="font-display text-xl tracking-tight text-coffee-900"
        >
          ASWIN <span className="text-caramel">COFFEE</span> HOUSE
        </Link>

        <ul className="hidden md:flex items-center gap-10 font-mono text-[13px] uppercase tracking-widest text-coffee-800">
          {links.map((link) => (
            <li key={link.label}>
              {link.type === "page" ? (
                <Link
                  to={link.href}
                  className="hover:text-caramel transition-colors"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  href={link.href}
                  className="hover:text-caramel transition-colors"
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <a
          href="/#visit"
          className="hidden md:inline-block font-mono text-[13px] uppercase tracking-widest border border-coffee-900 text-coffee-900 px-5 py-2 hover:bg-coffee-900 hover:text-cream transition-colors"
        >
          Find us
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          ☰
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-cream p-6">
          {links.map((link) =>
            link.type === "page" ? (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setOpen(false)}
                className="block py-2"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2"
              >
                {link.label}
              </a>
            )
          )}
        </div>
      )}
    </header>
  );
}