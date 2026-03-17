function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <div className="brand-row">
          <img src="/images/movie-open.png" alt="logo" />
          <img src="/images/CHILL.png" alt="CHILL" />
        </div>
        <p>© 2026 Chill. All Rights Reserved.</p>
      </div>

      <div className="footer-right">
        <div className="footer-column">
          <h4>Genre</h4>
          <div className="footer-links-grid">
            <a href="/">Aksi</a>
            <a href="/">Drama</a>
            <a href="/">Komedi</a>
            <a href="/">Anime</a>
            <a href="/">Romantis</a>
            <a href="/">Thriller</a>
          </div>
        </div>

        <div className="footer-column">
          <h4>Bantuan</h4>
          <div className="footer-links-list">
            <a href="/">FAQ</a>
            <a href="/">Kontak Kami</a>
            <a href="/">Privasi</a>
            <a href="/">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;