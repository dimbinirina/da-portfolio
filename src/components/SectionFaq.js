
import { useState } from "react";

export default function SectionFaq() {

    const [faqs] = useState([
        {
            question: "Que fait un développeur WordPress freelance ?",
            answer: "Je conçois des sites WordPress adaptés à chaque projet : je transforme votre maquette en site fonctionnel, je crée un espace où vous pouvez modifier vos contenus facilement, et j’ajoute les fonctionnalités dont vous avez besoin (formulaires, boutique en ligne, prise de rendez-vous…)."
        },
        {
            question: "Pouvez-vous transformer une maquette Figma en site WordPress ?",
            answer: "Oui. J’intègre les maquettes Figma, Adobe XD ou PSD en sites WordPress responsives et fidèles au design. Je développe ensuite la structure WordPress et les champs nécessaires pour permettre au client de gérer facilement son contenu."
        },
        {
            question: "Pourquoi choisir un thème WordPress sur mesure ?",
            answer: "Un thème WordPress sur mesure permet d’adapter précisément l’interface, la structure et les fonctionnalités aux besoins du projet. Il permet également de limiter les éléments inutiles et de construire une base plus facile à maintenir et à faire évoluer."
        },
        {
            question: "Utilisez-vous ACF pour vos développements WordPress ?",
            answer: "Oui. C’est l’outil que j’utilise pour que vous puissiez modifier facilement les textes, images et sections de votre site, sans avoir besoin de toucher au code."
        },
        {
            question: "Travaillez-vous avec des agences web ?",
            answer: "Oui. J’interviens auprès d’agences web comme développeur WordPress freelance en renfort ou en sous-traitance. Je peux prendre en charge l’intégration de maquettes, le développement du thème, les fonctionnalités WordPress et les optimisations techniques."
        },
        {
            question: "Combien coûte un site WordPress sur mesure ?",
            answer: "Le prix dépend de la complexité du projet, du nombre de pages, des fonctionnalités, du niveau de personnalisation et des intégrations nécessaires. Mes projets commencent à partir de 900 € pour un site vitrine et de 1 900 € pour un site WordPress sur mesure. Un devis précis est établi après analyse du projet."
        },
        {
            question: "Travaillez-vous à distance ?",
            answer: "Oui. Je travaille à distance avec des entreprises, startups, designers et agences web, notamment pour des projets nécessitant du développement WordPress et l’intégration de maquettes."
        }
    ]);

    return (
        <section id="id-faq" className="kl-faq">
            <div className="container">
                <div className="row">

                    <div className="col-lg-4">
                        <div className="kl-title-faq">
                            <span className="kl-slogan">FAQ</span>
                            <h2 className="kl-title-all">
                                Foire aux questions
                            </h2>
                            <p>
                                Les réponses à vos questions sur mes services
                                et le déroulement de votre projet.
                            </p>
                        </div>
                    </div>

                    <div className="col-lg-8">
                        <div className="accordion" id="id-accordion-faq">

                            {faqs.map((faq, index) => (
                                <div
                                    className="accordion-item kl-accordion-item"
                                    key={index}
                                >
                                    <h3
                                        className="accordion-header kl-accordion-header"
                                        id={`heading-faq-${index + 1}`}
                                    >
                                        <button
                                            className={`accordion-button kl-btn-faq ${
                                                index !== 0 ? "collapsed" : ""
                                            }`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#collapse-faq-${index + 1}`}
                                            aria-expanded={index === 0}
                                            aria-controls={`collapse-faq-${index + 1}`}
                                        >
                                            {faq.question}
                                        </button>
                                    </h3>

                                    <div
                                        id={`collapse-faq-${index + 1}`}
                                        className={`accordion-collapse collapse ${
                                            index === 0 ? "show" : ""
                                        }`}
                                        aria-labelledby={`heading-faq-${index + 1}`}
                                        data-bs-parent="#id-accordion-faq"
                                    >
                                        <div className="accordion-body kl-accordion-body">
                                            <p>{faq.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
