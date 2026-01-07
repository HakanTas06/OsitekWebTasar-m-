import { NavLink } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container">
                <NavLink className="navbar-brand fw-bold" to="/">
                    <img
                        src="https://ositek.com.tr/wp-content/uploads/2023/02/cropped-logo-1.png"
                        alt="Ositek Logo"
                        style={{ maxHeight: "80px", width: "auto", marginTop: "-10px" }}
                    />
                </NavLink>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="menu">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <NavLink
                                to="/"
                                className={({ isActive }) => "nav-link" + (isActive ? " active-link" : "")}
                            >
                                Ana Sayfa
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/hizmetlerimiz"
                                className={({ isActive }) => "nav-link" + (isActive ? " active-link" : "")}
                            >
                                Hizmetlerimiz
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/biz-kimiz"
                                className={({ isActive }) => "nav-link" + (isActive ? " active-link" : "")}
                            >
                                Biz Kimiz?
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/blog"
                                className={({ isActive }) => "nav-link" + (isActive ? " active-link" : "")}
                            >
                                Blog
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink
                                to="/iletisim"
                                className={({ isActive }) => "nav-link" + (isActive ? " active-link" : "")}
                            >
                                İletişim
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Header;

/*import { Link } from "react-router-dom";

function Header() {
    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    <img
                        src="https://ositek.com.tr/wp-content/uploads/2023/02/cropped-logo-1.png"
                        alt="Ositek Logo"
                        style={{ maxHeight: "80px", width: "auto", marginTop: "-10px" }}
                    />
                </Link>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#menu"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="menu">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/">
                                Ana Sayfa
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/hizmetlerimiz">
                                Hizmetlerimiz
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/biz-kimiz">
                                Biz Kimiz?
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/blog">
                                Blog
                            </Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/iletisim">
                                İletişim
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Header;*/
