import React from "react";

export default function IntroAbout() {
    return (
        <section className="kl-intro-about">
            <div className="container">
                <div className="row g-5">

                    <div className="col-lg-5">
                        <div className="kl-para-intro-about">
                            <p>
                                Je transforme des maquettes en sites WordPress
                                qui gardent leur promesse : fidèles au pixel
                                près, rapides à charger, et faciles à faire
                                vivre au quotidien.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="kl-desc-intro">
                            <div>
                                <p>
                                    Développeur WordPress freelance depuis plus
                                    de 8 ans, j’accompagne des agences web, des
                                    designers UI/UX et des entreprises qui
                                    veulent un site à la hauteur de leur
                                    maquette Figma, XD ou PSD.
                                </p>

                                <div>
                                    <p style={{ color: "#5e6068" }}>
                                        Mon rôle : reproduire fidèlement le
                                        design validé, construire une
                                        architecture propre avec ACF pour que
                                        le client gère son contenu seul, et
                                        livrer un site rapide, structuré et
                                        simple à faire évoluer. Que ce soit
                                        pour une création complète, une
                                        intégration de maquette, une refonte
                                        ou un renfort ponctuel sur un projet
                                        d’agence, je m’adapte au périmètre
                                        demandé.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="kl-cta-intro-about">
                            <a href="/contact/">
                                Discutons de votre projet
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
