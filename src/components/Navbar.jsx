import { Link, NavLink } from 'react-router-dom';

function Navbar(props) {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container flex-wrap">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="text-warning">C</span>INÉ+
        </Link>

        <div className="navbar-nav flex-wrap">
          <NavLink className="nav-link px-2" to="/">Accueil</NavLink>
          <NavLink className="nav-link px-2" to="/films">Films</NavLink>
          <NavLink className="nav-link px-2" to="/ajouter">Ajouter</NavLink>
          <NavLink className="nav-link px-2" to="/favoris">
            Favoris <span className="badge text-bg-warning">{props.nombreFavoris}</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
