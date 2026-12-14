import React from "react";
import { Link } from "react-router-dom";

export default function CtaSinglePortfolio() {
    return (
        <section className="kl-cta-realisation">
            <div className="container">
                <div className="kl-bloc-cta-realisation d-flex">
                    <div className="kl-txt-cta-realisation d-flex">
                        <div className="kl-icon-cta">
                            <i className="bi bi-send"></i>
                        </div>

                        <div className="kl-txt-cta">
                            <h2>Vous avez un projet similaire ?</h2>
                            <p>
                                Discutons ensemble de votre projet et créons
                                un site qui vous ressemble.
                            </p>
                        </div>
                    </div>

                    <div className="kl-btn-cta">
                        <Link to="/contact">
                            Discutons de votre projet
                            <i className="bi bi-arrow-right"></i>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}