function MovieCard({ image, alt, variant = "vertical" }) {
  return (
    <div className={`film-card ${variant}`}>
      <img src={image} alt={alt} />
    </div>
  );
}

export default MovieCard;