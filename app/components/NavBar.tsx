const links = [
  { href: "#about", text: "about" },
  { href: "#tracks", text: "tracks" },
  { href: "#timeline", text: "timeline" },
  { href: "#faq", text: "faq" },
  { href: "#sponsors", text: "sponsors" },
];

export default function NavBar() {
  return (
    <header className="site-nav">
      <a className="site-nav__brand" href="#top">
        IEEE @ Northwestern University
      </a>
      <nav aria-label="Main navigation" className="site-nav__links">
        {links.map((item) => (
          <a href={item.href} key={item.href}>
            {item.text}
          </a>
        ))}
      </nav>
    </header>
  );
}
