import { Link, useLocation } from "react-router-dom";

function Navigation() {
    const location = useLocation();

    const navItems = [
        { path: "/", label: "Home" },
        { path: "/itinerary", label: "Itinerary" },
    ];

    return (
        <div className="navigation">
            <div className="nav-header">Menu</div>
            <nav className="nav-content">
                <ul className="nav-list">
                    {navItems.map((item) => (
                        <li key={item.path} className="nav-item">
                            <Link
                                to={item.path}
                                className={`nav-link ${location.pathname === item.path ? "active" : ""}`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}

export default Navigation;
