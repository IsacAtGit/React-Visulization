export default function MovieCard({ id, title, year, rating }) {
  return (
    <article className="movie-card">
      <div className="movie-card__poster" aria-hidden="true" />
      <div className="movie-card__body">
        <h2 className="movie-card__title">{title}</h2>
        <p className="movie-card__meta">
          <span>{year}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </p>
        <p className="movie-card__id">#{id}</p>
      </div>
    </article>
  )
}
