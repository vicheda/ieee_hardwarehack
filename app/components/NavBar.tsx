"use client";

import { useState } from "react";

const links = [
  { href: "#about", text: "about" },
  { href: "#tracks", text: "tracks" },
  { href: "#timeline", text: "timeline" },
  { href: "#faq", text: "faq" },
  { href: "#sponsors", text: "sponsors" },
];

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-nav${menuOpen ? " site-nav--open" : ""}`}>
      <a className="site-nav__brand" href="#top">
        IEEE @ Northwestern University
      </a>
      <button
        aria-controls="site-nav-links"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        className="site-nav__toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        aria-label="Main navigation"
        className="site-nav__links"
        id="site-nav-links"
      >
        {links.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
            {item.text}
          </a>
        ))}
      </nav>
    </header>
  );
}
