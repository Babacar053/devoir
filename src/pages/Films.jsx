import { useState } from 'react';
import FilmList from '../components/FilmList.jsx';

function Films(props) {
  const [recherche, setRecherche] = useState('');

  const filmsTrouves = props.films.filter((film) =>
    film.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  function mettreAJourLaRecherche(e) {
    setRecherche(e.target.value);
  }

  function effacerLaRecherche() {
    setRecherche('');
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Liste des films</h2>
        <span className="text-secondary">{filmsTrouves.length} film(s)</span>
      </div>

      <div className="input-group mb-4">
        <span className="input-group-text"><i className="bi bi-search"></i></span>
        <input
          type="search"
          className="form-control"
          placeholder="Rechercher un film par son titre..."
          value={recherche}
          onChange={mettreAJourLaRecherche}
        />
        {recherche !== '' && (
          <button className="btn btn-outline-secondary" onClick={effacerLaRecherche}>
            Effacer
          </button>
        )}
      </div>

      <FilmList
        films={filmsTrouves}
        favoris={props.favoris}
        ajouterOuRetirerFavori={props.ajouterOuRetirerFavori}
        supprimerFilmDeLaListe={props.supprimerFilmDeLaListe}
      />
    </div>
  );
}

export default Films;
