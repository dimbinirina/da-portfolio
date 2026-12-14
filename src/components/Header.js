
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import logo from "../assets/images/logo.png";

export default function Header() {

    const location = useLocation();

    // Gestion des ancres après navigation
    useEffect(() => {

        if (location.pathname === "/" && location.hash) {

            const id = decodeURIComponent(location.hash.substring(1));

            requestAnimationFrame(() => {
                const section = document.getElementById(id);

                if (section) {
                    section.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }
            });

        }

    }, [location.pathname, location.hash]);

    return (
        <header className="header sticky-top" id="header">
            <div className="container">
                <nav className="navbar navbar-expand-lg kl-navbar-menu">

                    {/* Logo */}
                    <a className="navbar-brand kl-logo" id="logo" href="/">
                        <img src={logo} alt="Logo" />
                    </a>

                    {/* Menu mobile */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarmenu"
                        aria-controls="navbarmenu"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navigation */}
                    <div className="collapse navbar-collapse" id="navbarmenu">

                        <ul className="navbar-nav navbar-menu kl-menu me-auto ms-auto">

                            <li className="nav-item">
                                <Link className="nav-link" to="/a-propos">
                                    À propos
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/#id-for-whom">
                                    Pour qui
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/#id-portfolio">
                                    Réalisations
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/#id-tarif">
                                    Tarifs
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">
                                    Contact
                                </Link>
                            </li>

                        </ul>

                        {/* CTA Calendly */}
                        <div className="kl-bloc-cta-calendly">
                            <a
                                href="https://calendly.com/aimerakotoarisoa53/30min"
                                className="kl-cta-calendly"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Prendre rendez-vous
                            </a>
                        </div>

                    </div>
                </nav>
            </div>
        </header>
    );
}
