
import React from "react";

export default function Devis() {
    return (
        <section className="kl-devis active">
            <div className="container">
                <div className="row g-5">

                    {/* INFORMATIONS PRATIQUES */}
                    <div className="col-lg-7">
                        <div className="kl-bloc-info-form-contact">
                            <h2>Infos pratiques</h2>

                            <dl>
                                <dt>Localisation</dt>
                                <dd>Madagascar (UTC+3)</dd>

                                <dt>Disponibilité</dt>
                                <dd>100% à distance, agences et entreprises</dd>

                                <dt>Délai de réponse</dt>
                                <dd>Sous 24h ouvrées</dd>

                                <dt>Langues</dt>
                                <dd>Français</dd>
                            </dl>

                            <hr />

                            <div className="kl-txt-utc">
                                <b>UTC+3</b>

                                <span>
                                    1 à 2 h de décalage avec la France :
                                    des échanges en direct sur vos horaires.
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* FORMULAIRE */}
                    <div className="col-lg-5">
                        <div className="kl-info-hero-contact">

                            <a href="mailto:aimerakotoarisoa53@gmail.com">
                                <span className="ic">
                                    <i className="bi bi-envelope"></i>
                                </span>

                                <span>
                                    <b>E-mail</b>
                                    aimerakotoarisoa53@gmail.com
                                </span>
                            </a>

                            <a
                                href="https://wa.me/261327129398"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="ic">
                                    <i className="bi bi-arrow-up-right"></i>
                                </span>

                                <span>
                                    <b>WhatsApp</b>
                                    +261327129398
                                </span>
                            </a>

                            <a
                                href="https://calendly.com/aimerakotoarisoa53/30min"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="ic">
                                    <i className="bi bi-calendar-check"></i>
                                </span>

                                <span>
                                    <b>Rendez-vous</b>
                                    30 minutes, en visio
                                </span>
                            </a>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
