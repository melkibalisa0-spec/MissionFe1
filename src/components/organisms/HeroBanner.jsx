function HeroBanner() {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Duty After School</h1>
          <p>
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara,
            termasuk siswa sekolah menengah.
          </p>

          <div className="hero-actions">
            <button className="btn-primary">Mulai</button>
            <button className="btn-secondary">Selengkapnya</button>
            <button className="btn-age">18+</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;