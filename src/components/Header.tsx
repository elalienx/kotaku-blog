export default function Header() {
  // Properties
  const links = ["Latest", "Games", "Culture", "About"];

  return (
    <header className="site-header">
      <a className="wordmark" href="/" aria-label="Kotaku home">
        KOTAKU<span>!</span>
      </a>
      <nav aria-label="Main navigation">
        {links.map((link) => (
          <a className="demo-disabled" href="#" key={link}>
            {link}
          </a>
        ))}
      </nav>
      <a className="tip-link demo-disabled" href="#">
        Send a tip <span>↗</span>
      </a>
    </header>
  );
}
