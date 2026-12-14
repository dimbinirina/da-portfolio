import React from "react";
import AboutSectionImg from "../assets/images/image-about.jpg"

export default function AboutSection() {
    return (
        
        <section id="id-about" className="kl-about">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-5">
                        <div className="kl-bloc-img-about relative">
                            <img
                                src={AboutSectionImg}
                                className="img-fluid"
                                alt="À propos de mon activité de développeur WordPress"
                            />
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="kl-bloc-content-about">

                            <div className="kl-title-about">
                                <span className="kl-slogan">À propos</span>

                                <h2 className="kl-title-all">
                                    Développeur WordPress pour vos projets sur mesure
                                </h2>
                            </div>

                            <div className="kl-content-about">
                                <p>
                                    Depuis plus de 8 ans, j’aide les agences web, designers UI/UX et TPE/PME à donner vie à leurs maquettes : un site qui respecte chaque détail du design, rapide, structuré et simple à faire évoluer.
                                </p>

                                <p style={{ color: "#5e6068" }}>
                                    Création complète, intégration de maquette, refonte ou renfort ponctuel : je m’adapte à votre projet, de l’intégration jusqu’à la mise en ligne.
                                </p>
                            </div>
                            <div className="kl-expertise">
                                <div className="kl-item-expertise">Maquette Figma, XD ou PSD reproduite à l’identique</div>
                                <div className="kl-item-expertise">Thème conçu pour vous, sans dizaines de plugins qui ralentissent</div>
                                <div className="kl-item-expertise">Administration simple : vos textes et images, sans dépendre de moi</div>
                                <div className="kl-item-expertise">Affichage soigné sur mobile, tablette et ordinateur</div>
                                <div className="kl-item-expertise">Refonte et modernisation de sites existants</div>
                                <div className="kl-item-expertise">SEO technique et optimisation des performances</div>
                            </div>

                            <div className="kl-cta-about">
                                <a href="/contact">
                                    Demander un devis
                                </a>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>

    )
}