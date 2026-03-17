import MovieCard from "./MovieCard";

function MovieSection({ title, movies, movieRef, variant = "vertical", onScrollLeft, onScrollRight }) {
  return (
    <section className="movie-section">
      <h2>{title}</h2>

      <div className="row-wrapper">
        <button className="arrow left" onClick={onScrollLeft}>
          ‹
        </button>

        <div className={`film-row ${variant === "horizontal" ? "horizontal" : ""}`} ref={movieRef}>
          {movies.map((movie, index) => (
            <MovieCard
              key={index}
              image={movie.image}
              alt={movie.alt}
              variant={variant}
            />
          ))}
        </div>

        <button className="arrow right" onClick={onScrollRight}>
          ›
        </button>
      </div>
    </section>
  );
}

export default MovieSection;