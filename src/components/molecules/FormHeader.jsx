function FormHeader({ title, subtitle }) {
  return (
    <>
      <div className="logo-row">
        <img src="/images/movie-open.png" alt="logo open" />
        <img src="/images/CHILL.png" alt="Logo CHILL" />
      </div>

      <div className="card-title">
        <p>{title}</p>
        <p>{subtitle}</p>
      </div>
    </>
  );
}

export default FormHeader;