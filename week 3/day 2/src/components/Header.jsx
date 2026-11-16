function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="My Portfolio home">
          <span className="brand-mark">R</span>
          <span>My Portfolio</span>
        </a>
        <span className="header-tag">React practice project</span>
      </div>
    </header>
  );
}

export default Header;