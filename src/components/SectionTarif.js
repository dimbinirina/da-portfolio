export default function SectionTarif() {

    const offres = [
        {
            id: 1,
            title: "Site Vitrine",
            price: "900€",
            description: "Pour lancer une présence pro en ligne",
            features: [
                "Jusqu'à 5 pages, formulaire inclus",
                "Design responsive",
                "Intégration Figma → WordPress",
                "SEO de base",
                "Support 5 jours"
            ],
            className: ""
        },
        {
            id: 2,
            title: "Site Sur Mesure",
            price: "1900€",
            description: "Pour une identité visuelle forte à respecter",
            features: [
                "Pages illimitées",
                "Thème WordPress custom",
                "ACF avancé",
                "Optimisation des performances",
                "Support 10 jours"
            ],
            className: "kl-offer-mesure"
        },
        {
            id: 3,
            title: "Refonte / Maintenance",
            price: "sur devis",
            description: "Pour moderniser sans tout reconstruire",
            features: [
                "Audit complet",
                "Modernisation du design",
                "Optimisation SEO",
                "Migration sécurisée",
                "Suivi mensuel"
            ],
            className: ""
        }
    ];

    return (
        <section id="id-tarif" className="kl-tarif active">
            <div className="container">

                <div className="kl-title-tarif text-center">
                    <span className="kl-slogan">Tarifs</span>
                    <h2 className="kl-title-all">
                        Des offres adaptées à vos besoins
                    </h2>
                </div>

                <div className="kl-list-offert">
                    <div className="row g-5">

                        {offres.map((offre) => (
                            <div className="col-lg-4" key={offre.id}>
                                <div className={`kl-item-offer ${offre.className}`}>

                                    <h3>{offre.title}</h3>

                                    <h4>
                                        {offre.price !== "sur devis" && (
                                            <span>à partir de </span>
                                        )}
                                        {offre.price}
                                    </h4>

                                    <p>{offre.description}</p>

                                    <ul className="kl-all-offer">
                                        {offre.features.map((feature, index) => (
                                            <li key={index}>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>

                                </div>
                            </div>
                        ))}

                    </div>

                    <div className="kl-offer-agence text-center">
                        <p>
                            Vous êtes une agence ? Forfait par maquette ou TJM,
                            sur devis.
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
