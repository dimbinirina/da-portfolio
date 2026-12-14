import React from "react";

export default function GuideProject() {
    return (
        <section className="kl-guide-project active">
            <div className="container">

                <div className="kl-title-guide-project">
                    <span className="kl-slogan">
                        Ma manière de travailler
                    </span>

                    <h2 className="kl-title-all">
                        Ce qui guide chaque projet
                    </h2>
                </div>

                <div className="kl-bloc-guide-project">
                    <div className="row g-5">

                        <div className="col-lg-4">
                            <div className="kl-item-guide-project">
                                <h3>Fidélité au design</h3>

                                <p>
                                    Votre maquette reste la référence du début
                                    à la fin de l'intégration.
                                </p>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="kl-item-guide-project">
                                <h3>Communication claire</h3>

                                <p>
                                    Un suivi simple et régulier, sans jargon
                                    inutile, pour avancer efficacement.
                                </p>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="kl-item-guide-project">
                                <h3>Sites pensés pour durer</h3>

                                <p>
                                    Une architecture propre, sans multitude
                                    de plugins, facile à administrer et à
                                    faire évoluer.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
