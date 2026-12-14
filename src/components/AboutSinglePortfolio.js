
export default function AboutSinglePortfolio({ portfolio }) {
    return (
        <section className="kl-about-realisation">
            <div className="container">
                <div className="row">

                    <div className="col-md-5">
                        <div className="kl-bloc-about-realisation">

                            <h2 className="kl-title-realisation">
                                A propos du projet
                            </h2>

                            {portfolio.about.map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}

                            {portfolio.tasks.length > 0 && (
                                <ul className="kl-list-tache">
                                    {portfolio.tasks.map((task, index) => (
                                        <li key={index}>{task}</li>
                                    ))}
                                </ul>
                            )}

                        </div>
                    </div>

                    <div className="col-md-7">
                        <div className="bloc-functions-project">

                            <h2 className="kl-title-realisation">
                                Fonctionnalités clés
                            </h2>

                            <div className="row">

                                {portfolio.features.map((feature, index) => (
                                    <div className="col-md-4" key={index}>
                                        <div className="kl-item-project">

                                            <div className="kl-bloc-icon-project">
                                                <i className={`bi ${feature.icon}`}></i>
                                            </div>

                                            <h3>{feature.title}</h3>
                                            <h4>{feature.subtitle}</h4>

                                        </div>
                                    </div>
                                ))}

                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
