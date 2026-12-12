import React from "react";
import logo from "../assets/images/logo.png";

export default function Header() {
    return (
        <header className="header sticky-top" id="header">
            <div className="container">
                <nav className="navbar navbar-expand-lg kl-navbar-menu">

                    <a className="navbar-brand kl-logo" id="logo" href="/">
                        <img src={logo} alt="Logo" />
                    </a>

                    <button className="navbar-toggler" type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarmenu"
                        aria-controls="navbarmenu"
                        aria-expanded="false"
                        aria-label="Toggle navigation">

                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarmenu">

                        <ul className="navbar-nav navbar-menu kl-menu me-auto ms-auto">
                            <li className="nav-item">
                                <a className="nav-link active" href="#">A propos</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#id-for-whom">Pour qui</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Réalisations</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Tarifs</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">Contact</a>
                            </li>
                        </ul>

                        <div className="kl-bloc-cta-calendly">
                            <a href="https://calendly.com/aimerakotoarisoa53/30min"
                                className="kl-cta-calendly"
                                target="_blank"
                                rel="noopener noreferrer">
                                Prendre rendez-vous
                            </a>
                        </div>

                    </div>
                </nav>
            </div>
        </header>
    )
}