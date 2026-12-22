import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Accueil from './pages/Accueil.jsx';
import Films from './pages/Films.jsx';
import AjouterFilm from './pages/AjouterFilm.jsx';
import Favoris from './pages/Favoris.jsx';
import filmsDeDepart from './data/films.js';

function App() {

  const [films, setFilms] = useState(filmsDeDepart);

  const [favoris, setFavoris] = useState([]);

  function ajouterFilmDansLaListe(nouveauFilm) {
    setFilms([...films, nouveauFilm]);
  }

  function supprimerFilmDeLaListe(id) {
    const position = films.findIndex((film) => film.id === id);

    const avant = films.slice(0, position);
    const apres = films.slice(position + 1);

    setFilms([...avant, ...apres]);

    setFavoris(favoris.filter((numero) => numero !== id));
  }

  function ajouterOuRetirerFavori(id) {
    if (favoris.includes(id)) {
      setFavoris(favoris.filter((numero) => numero !== id));
    } else {
      setFavoris([...favoris, id]);
    }
  }

  return (
    <div>
      <Navbar nombreFavoris={favoris.length} />

      <main className="container py-4">
        <Routes>
          <Route
            path="/"
            element={<Accueil nombreFilms={films.length} />}
          />

          <Route
            path="/films"
            element={
              <Films
                films={films}
                favoris={favoris}
                ajouterOuRetirerFavori={ajouterOuRetirerFavori}
                supprimerFilmDeLaListe={supprimerFilmDeLaListe}
              />
            }
          />

          <Route
            path="/ajouter"
            element={<AjouterFilm ajouterFilmDansLaListe={ajouterFilmDansLaListe} />}
          />

          <Route
            path="/favoris"
            element={
              <Favoris
                films={films}
                favoris={favoris}
                ajouterOuRetirerFavori={ajouterOuRetirerFavori}
                supprimerFilmDeLaListe={supprimerFilmDeLaListe}
              />
            }
          />
        </Routes>
      </main>

    </div>
  );
}

export default App;
