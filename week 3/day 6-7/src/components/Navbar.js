export default function Navbar() {
  return (
    <nav className="navbar">
      <a className="brand" href="#" aria-label="Fieldnotes home">
        <span className="brand-symbol">F.</span>
        <span>FIELDNOTES</span>
      </a>
      <div className="nav-links">
        <a href="#latest">Journal</a>
        <a href="#about">About</a>
        <a className="nav-contact" href="mailto:hello@example.com">Say hello <span>↗</span></a>
      </div>
    </nav>
  );
}
