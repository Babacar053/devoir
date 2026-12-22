import FilmCard from './FilmCard.jsx';

function FilmList(props) {
  if (props.films.length === 0) {
    return <div className="alert alert-info">Aucun film à afficher.</div>;
  }

  return (
    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
      {props.films.map((film) => (
        <div className="col" key={film.id}>
          <FilmCard
            film={film}
            estFavori={props.favoris.includes(film.id)}
            ajouterOuRetirerFavori={props.ajouterOuRetirerFavori}
            supprimerFilmDeLaListe={props.supprimerFilmDeLaListe}
          />
        </div>
      ))}
    </div>
  );
}

export default FilmList;
