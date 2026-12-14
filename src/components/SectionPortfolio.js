import { useState } from "react";
import { Link } from "react-router-dom";

import portfolioData from "../data/portfolioData";

export default function SectionPortfolio() {
    const [showAllPortfolio, setShowAllPortfolio] = useState(false);

    return (
        <section id="id-portfolio" className="kl-portfolio active">
            <div className="container">

                <div className="kl-title-portfolio">
                    <span className="kl-slogan">Réalisations</span>

                    <h2 className="kl-title-all">
                        Mes réalisations WordPress et projets web
                    </h2>

                    <p>
                        Une sélection de sites livrés. Chaque projet est détaillé :
                        contexte, défi, solution et résultat.
                    </p>
                </div>

                <div className="kl-list-portfolio">
                    <div className="row">

                        {portfolioData.map((item, index) => (
                            <div
                                className={`col-lg-4 bloc-portfolio ${
                                    index >= 6 && !showAllPortfolio
                                        ? "hidden-portfolio"
                                        : ""
                                }`}
                                key={item.id}
                            >
                                <Link
                                    to={`/realisations/${item.slug}`}
                                    className="kl-item-portfolio"
                                >
                                    <div className="kl-thumb-portfolio">
                                        <img
                                            src={item.image}
                                            className="img-fluid"
                                            alt={item.alt}
                                        />
                                    </div>

                                    <div className="kl-txt-portfolio">
                                        <div>
                                            <h3>{item.title}</h3>
                                            <h4>{item.category}</h4>
                                        </div>

                                        <i className="bi bi-box-arrow-up-right"></i>
                                    </div>
                                </Link>
                            </div>
                        ))}

                    </div>
                </div>

            </div>
        </section>
    );
}