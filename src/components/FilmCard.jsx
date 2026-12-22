function FilmCard(props) {
  const film = props.film;

  let couleur = 'btn-outline-secondary';
  let coeur = 'bi-heart';

  if (props.estFavori) {
    couleur = 'btn-outline-danger';
    coeur = 'bi-heart-fill';
  }

  function quandOnCliqueSurFavori() {
    props.ajouterOuRetirerFavori(film.id);
  }

  function quandOnCliqueSurSupprimer() {
    props.supprimerFilmDeLaListe(film.id);
  }

  return (
    <div className="card h-100 border-0 shadow-sm">
      <img src={film.image} className="card-img-top affiche" alt={film.titre} />

      <div className="card-body">
        <h6 className="card-title fw-bold">{film.titre}</h6>
        <p className="small text-secondary mb-1">{film.realisateur}</p>
        <p className="small mb-1">{film.annee} · {film.genre}</p>
        <p className="small mb-3">⭐ {film.note}/10</p>

        <div className="d-flex flex-wrap justify-content-between gap-2">
          <button className={'btn btn-sm ' + couleur} onClick={quandOnCliqueSurFavori}>
            <i className={'bi ' + coeur}></i> Favori
          </button>

          <button className="btn btn-sm btn-danger" onClick={quandOnCliqueSurSupprimer}>
            <i className="bi bi-trash"></i> Supprimer
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilmCard;
