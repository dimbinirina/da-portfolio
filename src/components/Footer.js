import React from "react";
import logoFooter from "../assets/images/logo.png";

export default function Footer() {
    return (
        
<footer id="footer" className="footer">
    <div className="container">
        <div className="row g-5">

            <div className="col-lg-3 col-md-12">
                <div className="kl-logo-footer">
                    <a href="/">
                        <img src={logoFooter} className="img-fluid" alt="Logo footer" />
                    </a>
                </div>

                <div className="kl-slogan-footer">
                    <p>Donnez vie à votre présence en ligne avec moi</p>
                </div>

                <div className="reseau-socio-footer">
                    <ul>
                        <li>
                            <a href="https://www.linkedin.com/in/dimbinirina-aim%C3%A9-603720167/" target="_blank" rel="noopener noreferrer">
                                <i className="bi bi-linkedin"></i>
                            </a>
                        </li>
                        <li>
                            <a href="https://github.com/dimbinirina" target="_blank" rel="noopener noreferrer">
                                <i className="bi bi-github"></i>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="col-lg-3 col-md-12">
                <div className="kl-link-use">
                    <h4>Liens rapide</h4>
                    <ul className="kl-list-use">
                        <li>
                            <a className="nav-link" href="/a-propos">A propos</a>
                        </li>
                        <li>
                            <a className="nav-link" href="/#id-for-whom">Pour qui</a>
                        </li>
                        <li>
                            <a className="nav-link" href="/#id-portfolio">Réalisations</a>
                        </li>
                        <li>
                            <a className="nav-link" href="/#id-tarif">Tarifs</a>
                        </li>
                        <li>
                            <a className="nav-link" href="/contact">Contact</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="col-lg-3 col-md-12">
                <div className="kl-link-use">
                    <h4>Mes services</h4>
                    <ul className="kl-service-footer">
                        <div className="kl-bloc-list-use">
                            <li>Intégration de maquettes graphiques</li>
                            <li>Création de sites WordPress sur mesure</li>
                            <li>Refonte et amélioration de sites web</li>
                        </div>
                    </ul>
                </div>
            </div>

            <div className="col-lg-3 col-md-12">
                <div className="kl-link-use">
                    <h4>Me joindre</h4>
                    <ul className="kl-me">
                        <li>
                            <a href="https://wa.me/+261327129398" target="_blank" rel="noopener noreferrer">
                                <i className="bi bi-whatsapp"></i>
                                +261 32 71 293 98
                            </a>
                        </li>
                        <li>
                            <a href="tel:+261327129398">
                                <i className="bi bi-telephone"></i>
                                +261 32 71 293 98
                            </a>
                        </li>
                        <li>
                            <a href="mailto:aimerakotoarisoa53@gmail.com ">
                                <i className="bi bi-envelope-open"></i>
                                aimerakotoarisoa53@gmail.com 
                            </a>
                        </li>
                    </ul>
                </div>
            </div>

        </div>

        <div className="kl-copyright">
            <p>
                &copy; 2026 — Site internet réalisé et hébergé par Dimbinirina Aimé
            </p>
        </div>

    </div>
</footer>

    )
}