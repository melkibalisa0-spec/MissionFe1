import { useRef } from "react";
import "../styles/home.css";
import Navbar from "../components/organisms/Navbar";
import HeroBanner from "../components/organisms/HeroBanner";
import Footer from "../components/organisms/Footer";
import MovieCard from "../components/organisms/MovieCard";
import MovieSection from "../components/organisms/MovieSection";
import MainLayout from "../components/templates/MainLayout";
import {
  continueWatching,
  topRatingMovies,
  trendingMovies,
  newReleaseMovies,
} from "../data/movies";
function Home() {
  const continueRef = useRef(null);
  const topRef = useRef(null);
  const trendingRef = useRef(null);
  const newRef = useRef(null);

  const scrollRow = (ref, direction) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: direction === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  return (
    <div className="home-page">
      <header id="header">
        <div className="header-left">
          <img src="/images/movie-open.png" alt="Chill" />
          <img src="/images/CHILL.png" alt="Chill" />
          <nav className="header-nav">
            <a href="/">Series</a>
            <a href="/">Film</a>
            <a href="/">Daftar Saya</a>
          </nav>
        </div>
        <img src="/images/69.png" alt="logo" className="avatar" />
      </header>

      <section id="hero">
        <div className="hero-content">
          <h1>Duty After School</h1>
          <p>
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang.
          </p>
          <div className="hero-controls">
            <button className="btn-main">Mulai</button>
            <button>Selengkapnya</button>
            <button>18+</button>
          </div>
        </div>
      </section>

      <main>
        <section id="continue">
          <h2>Melanjutkan Tonton Film</h2>
          <div className="row-wrapper">
            <button
              className="arrow left"
              onClick={() => scrollRow(continueRef, "left")}
            >
              ‹
            </button>
            <div className="film-row horizontal" ref={continueRef}>
              <div className="film-card horizontal">
                <img src="/images/dontlook.png" alt="Film 1" />
              </div>
              <div className="film-card horizontal">
                <img src="/images/allofus.png" alt="Film 2" />
              </div>
              <div className="film-card horizontal">
                <img src="/images/blulock.png" alt="Film 3" />
              </div>
              <div className="film-card horizontal">
                <img src="/images/otto.png" alt="Film 4" />
              </div>
              <div className="film-card horizontal">
                <img src="/images/dontlook.png" alt="Film 5" />
              </div>
              <div className="film-card horizontal">
                <img src="/images/allofus.png" alt="Film 6" />
              </div>
            </div>
            <button
              className="arrow right"
              onClick={() => scrollRow(continueRef, "right")}
            >
              ›
            </button>
          </div>
        </section>

        <section id="top-rating">
          <h2>Top Rating Film dan Series Hari Ini</h2>
          <div className="row-wrapper">
            <button
              className="arrow left"
              onClick={() => scrollRow(topRef, "left")}
            >
              ‹
            </button>
            <div className="film-row" ref={topRef}>
              <div className="film-card vertical"><img src="/images/23.png" alt="Film A" /></div>
              <div className="film-card vertical"><img src="/images/24.png" alt="Film B" /></div>
              <div className="film-card vertical"><img src="/images/25.png" alt="Film C" /></div>
              <div className="film-card vertical"><img src="/images/26.png" alt="Film D" /></div>
              <div className="film-card vertical"><img src="/images/27.png" alt="Film E" /></div>
              <div className="film-card vertical"><img src="/images/23.png" alt="Film F" /></div>
              <div className="film-card vertical"><img src="/images/24.png" alt="Film G" /></div>
            </div>
            <button
              className="arrow right"
              onClick={() => scrollRow(topRef, "right")}
            >
              ›
            </button>
          </div>
        </section>

        <section id="trending">
          <h2>Film Trending</h2>
          <div className="row-wrapper">
            <button
              className="arrow left"
              onClick={() => scrollRow(trendingRef, "left")}
            >
              ‹
            </button>
            <div className="film-row" ref={trendingRef}>
              <div className="film-card vertical"><img src="/images/30.png" alt="Film A" /></div>
              <div className="film-card vertical"><img src="/images/31.png" alt="Film B" /></div>
              <div className="film-card vertical"><img src="/images/32.png" alt="Film C" /></div>
              <div className="film-card vertical"><img src="/images/33.png" alt="Film D" /></div>
              <div className="film-card vertical"><img src="/images/otto.png" alt="Film E" /></div>
              <div className="film-card vertical"><img src="/images/30.png" alt="Film F" /></div>
              <div className="film-card vertical"><img src="/images/31.png" alt="Film G" /></div>
            </div>
            <button
              className="arrow right"
              onClick={() => scrollRow(trendingRef, "right")}
            >
              ›
            </button>
          </div>
        </section>

        <section id="new-release">
          <h2>Rilis Baru</h2>
          <div className="row-wrapper">
            <button
              className="arrow left"
              onClick={() => scrollRow(newRef, "left")}
            >
              ‹
            </button>
            <div className="film-row" ref={newRef}>
              <div className="film-card vertical"><img src="/images/40.png" alt="Film A" /></div>
              <div className="film-card vertical"><img src="/images/41.png" alt="Film B" /></div>
              <div className="film-card vertical"><img src="/images/42.png" alt="Film C" /></div>
              <div className="film-card vertical"><img src="/images/43.png" alt="Film D" /></div>
              <div className="film-card vertical"><img src="/images/44.png" alt="Film E" /></div>
              <div className="film-card vertical"><img src="/images/41.png" alt="Film F" /></div>
            </div>
            <button
              className="arrow right"
              onClick={() => scrollRow(newRef, "right")}
            >
              ›
            </button>
          </div>
        </section>
      </main>

      <footer id="footer">
        <div className="footer-left">
          <img src="/images/movie-open.png" alt="logo" />
          <img src="/images/CHILL.png" alt="Chill" />
          <p>© 2026 Chill. All rights reserved.</p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Genre</h4>
            <div className="genre-list">
              <a>Action</a><a>Drama</a><a>Komedi</a><a>Sains & Alam</a>
              <a>Anak-anak</a><a>Fantasi</a><a>Petualangan</a><a>Thriller</a>
              <a>Anime</a><a>Kejahatan</a><a>Perang</a>
              <a>Britania</a><a>KDrama</a><a>Romantis</a>
            </div>
          </div>

          <div>
            <h4>Bantuan</h4>
            <a>FAQ</a>
            <a>Kontak Kami</a>
            <a>Privasi</a>
            <a>Syarat & Ketentuan</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;