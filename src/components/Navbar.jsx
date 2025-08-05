import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const location = useLocation();
  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <span className="navbar-brand">My Portfolio</span>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className={`nav-link${location.pathname==='/' ? ' active fw-bold' : ''}`} to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link${location.pathname==='/about' ? ' active fw-bold' : ''}`} to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link${location.pathname==='/projects' ? ' active fw-bold' : ''}`} to="/projects">Projects</Link>
              </li>
              <li className="nav-item">
                <Link className={`nav-link${location.pathname==='/contact' ? ' active fw-bold' : ''}`} to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <button onClick={toggleDarkMode} className="btn btn-outline-light ms-3">
                  {darkMode ? '🌙' : '☀️'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
