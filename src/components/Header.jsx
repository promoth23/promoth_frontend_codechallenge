import { Link } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">

            <div className="container">

                <Link className="navbar-brand fw-bold fs-3" to="/">
                    🏏 Cricket Team Management
                </Link>

                <div className="navbar-nav ms-auto">

                    <Link className="nav-link text-white" to="/">
                        Home
                    </Link>

                    <Link className="nav-link text-white" to="/add-player">
                        Add Player
                    </Link>

                    <Link className="nav-link text-white" to="/search-player">
                        Search Player
                    </Link>

                </div>

            </div>

        </nav>
    );
}

export default Header;