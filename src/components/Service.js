export default function Service() {
    return (
        
        <section id="id-service" className="kl-service">
            <div className="container">

                <div className="kl-title-service">
                    <span className="kl-slogan">Problèmes</span>
                    <h2 className="kl-title-all">
                        Ce qui pose problème, et comment je l'évite
                    </h2>
                </div>

                <div className="kl-bloc-tab-service">

                    <ul
                        className="nav nav-pills kl-nav-pills-service mb-5"
                        id="pills-tab"
                        role="tablist"
                    >
                        <li className="nav-item" role="presentation">
                            <button
                                className="nav-link active"
                                id="pills-home-tab"
                                data-bs-toggle="pill"
                                data-bs-target="#id-pills-vecu"
                                type="button"
                                role="tab"
                                aria-controls="id-pills-vecu"
                                aria-selected="true"
                            >
                                Vous avez déjà vécu ça ?
                            </button>
                        </li>

                        <li className="nav-item" role="presentation">
                            <button
                                className="nav-link"
                                id="id-pills-methode-tab"
                                data-bs-toggle="pill"
                                data-bs-target="#id-pills-methode"
                                type="button"
                                role="tab"
                                aria-controls="id-pills-methode"
                                aria-selected="false"
                                tabIndex="-1"
                            >
                                Ma méthode
                            </button>
                        </li>
                    </ul>

                    <div className="tab-content kl-tab-content-service" id="pills-tabContent">

                        <div
                            className="tab-pane fade show active"
                            id="id-pills-vecu"
                            role="tabpanel"
                            aria-labelledby="id-pills-vecu-tab"
                            tabIndex="0"
                        >
                            <div className="kl-list-problem">

                                <div className="kl-item-problem">
                                    <span>
                                        Le site final ne ressemble pas assez à la maquette
                                    </span>
                                </div>

                                <div className="kl-item-problem">
                                    <span>
                                        Le développement prend trop de temps
                                    </span>
                                </div>

                                <div className="kl-item-problem">
                                    <span>
                                        Le site est lent, ou difficile à modifier
                                    </span>
                                </div>

                                <div className="kl-item-problem">
                                    <span>
                                        Le client ne peut pas changer son contenu seul
                                    </span>
                                </div>

                                <div className="kl-item-problem">
                                    <span>
                                        Le rendu mobile est bancal
                                    </span>
                                </div>

                            </div>
                        </div>

                        <div
                            className="tab-pane fade"
                            id="id-pills-methode"
                            role="tabpanel"
                            aria-labelledby="id-pills-methode-tab"
                            tabIndex="0"
                        >
                            <div className="kl-list-methode">

                                <div className="kl-item-methode">
                                    <span>
                                        Intégration Figma vers WordPress, fidèle au pixel
                                    </span>
                                </div>

                                <div className="kl-item-methode">
                                    <span>
                                        Thème custom, structure propre et évolutive
                                    </span>
                                </div>

                                <div className="kl-item-methode">
                                    <span>
                                        ACF : le client gère ses contenus facilement
                                    </span>
                                </div>

                                <div className="kl-item-methode">
                                    <span>
                                        Responsive mobile et tablette
                                    </span>
                                </div>

                                <div className="kl-item-methode">
                                    <span>
                                        Vitesse et performance optimisées, SEO technique de base
                                    </span>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>

    )
}