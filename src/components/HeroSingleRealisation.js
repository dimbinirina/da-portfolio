
export default function HeroSinglePortfolio({ portfolio }) {
    return (
        <section className="kl-hero-realisaiton relative active">
            <div className="kl-content-hero-realisation">
                <div className="container">
                    <div className="row">

                        <div className="col-md-5">
                            <div className="kl-bloc-txt-hero-realisation">

                                <div className="kl-title-single-realisation">
                                    <h1>
                                        {portfolio.subtitle}
                                        <br />
                                        <span>{portfolio.title}</span>
                                    </h1>

                                    <p>{portfolio.description}</p>
                                </div>

                                <div className="kl-tecno-use">
                                    <ul>
                                        {portfolio.technologies.map((tech, index) => (
                                            <li key={index}>
                                                <img
                                                    src={tech.image}
                                                    className="img-fluid"
                                                    alt={tech.alt}
                                                />
                                                <span>{tech.name}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {portfolio.website && (
                                    <div className="kl-link-site more-about">
                                        <a
                                            href={portfolio.website}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            Visiter le site
                                            <i className="bi bi-box-arrow-up-right"></i>
                                        </a>
                                    </div>
                                )}

                            </div>
                        </div>

                        <div className="col-md-7">
                            <div className="kl-img-site">
                                <img
                                    src={portfolio.heroImage}
                                    className="img-fluid"
                                    alt={portfolio.heroImageAlt}
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
