import React from "react";
import HeroImg from "../assets/images/hero.png"

export default function Hero() {
    return (
        <section id="hero" className="kl-hero">
            <div className="container">
                <div className="row">

                    <div className="col-lg-6">
                        <div className="kl-content-hero">

                            <span className="kl-slogan">
                                Développeur WordPress freelance
                            </span>

                            <h1>Votre maquette Figma, <br/>
                                <span>intégrée fidèlement</span>
                            </h1>

                            <div className="kl-intro-txt-hero">
                                <p>
                                    J'aide les agences web, designers, entrepreneurs et coachs à transformer leurs designs en site WordPress qui ressemble vraiment au design prévu, rapide à charger, et que vous pourrez modifier vous-même sans toucher au code.
                                </p>
                            </div>

                            <div className="kl-cta-hero">
                                <div className="kl-btn-project">
                                    <a href="/contact">
                                        Discutons de votre projet
                                    </a>
                                </div>

                                <div className="kl-btn-realisatioin">
                                    <a href="#id-portfolio">
                                        Voir mes réalisations
                                    </a>
                                </div>
                            </div>

                            <div className="kl-info-expertise">
                                <span>
                                    <i className="fal fa-check"></i>
                                    +8 ans d'expérience
                                </span>

                                <span>
                                    <i className="fal fa-check"></i>
                                    Figma · XD · PSD
                                </span>

                                <span>
                                    <i className="fal fa-check"></i>
                                    Disponible à distance
                                </span>
                            </div>

                        </div>
                    </div>

                    <div className="col-lg-6">
                        <div className="kl-img-hero relative">

                            <div className="kl-bloc-img-hero relative">
                                <img
                                    src={HeroImg}
                                    alt="Développement WordPress sur mesure"
                                    className="img-fluid"
                                />
                            </div>

                            <div className="kl-figma-to-wp absolute">
                                <b>Figma → WordPress</b>
                                fidèle au pixel
                            </div>

                            <div className="kl delai absolute">
                                <b>Réponse sous 24h</b>
                                jours ouvrés
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
