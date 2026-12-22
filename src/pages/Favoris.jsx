import FilmList from '../components/FilmList.jsx';

function Favoris(props) {
  const filmsFavoris = props.films.filter((film) => props.favoris.includes(film.id));

  return (
    <div>
      <h2 className="mb-4">Mes films favoris</h2>
      <FilmList
        films={filmsFavoris}
        favoris={props.favoris}
        ajouterOuRetirerFavori={props.ajouterOuRetirerFavori}
        supprimerFilmDeLaListe={props.supprimerFilmDeLaListe}
      />
    </div>
  );
}

export default Favoris;
