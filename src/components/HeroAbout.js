
import React from "react";
import AboutImg from "../assets/images/image-about.jpg";

export default function HeroAbout() {
    return (
        <section id="hero" className="kl-hero active">
            <div className="container">
                <div className="row">
                    <div className="col-lg-7">
                        <div className="kl-content-hero">
                            <span className="kl-slogan">À propos</span>

                            <h1>
                                Le développeur derrière{" "}
                                <span>vos maquettes intégrées.</span>
                            </h1>

                            <div className="kl-intro-txt-hero">
                                <p>
                                    Développeur WordPress freelance basé à
                                    Madagascar, j'aide depuis plus de 8 ans les
                                    agences, designers et entreprises à
                                    transformer leurs maquettes en sites fidèles,
                                    rapides et faciles à gérer.
                                </p>
                            </div>

                            <div className="kl-info-expertise">
                                <span>
                                    <i className="fal fa-check"></i>
                                    Basé à Madagascar (UTC+3)
                                </span>

                                <span>
                                    <i className="fal fa-check"></i>
                                    100% à distance
                                </span>

                                <span>
                                    <i className="fal fa-check"></i>
                                    Réponse sous 24h ouvrées
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-5">
                        <div className="kl-img-hero-about relative">
                            <div className="kl-bloc-img-hero-about relative">
                                <img
                                    src={AboutImg}
                                    alt="Dimbinirina Aimé Développeur WordPress"
                                    className="img-fluid"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
