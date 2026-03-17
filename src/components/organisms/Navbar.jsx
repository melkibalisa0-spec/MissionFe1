function Navbar() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="brand-row">
          <img src="/images/movie-open.png" alt="logo" />
          <img src="/images/CHILL.png" alt="CHILL" />
        </div>

        <nav className="header-nav">
          <a href="/">Series</a>
          <a href="/">Film</a>
          <a href="/">Daftar Saya</a>
        </nav>
      </div>

      <img className="avatar" src="/images/69.png" alt="profile" />
    </header>
  );
}

export default Navbar;