import { useParams, Link } from "react-router-dom";

import portfolioData from "../data/portfolioData";
import HeroSingleRealisation from "../components/HeroSingleRealisation";
import AboutSinglePortfolio from "../components/AboutSinglePortfolio";
import ApercuSinglePortfolio from "../components/ApercuSinglePortfolio";
import CtaSinglePortfolio from "../components/CtaSinglePortfolio";

export default function SinglePortfolio() {
    const { slug } = useParams();

    // Récupérer le projet correspondant au slug
    const portfolio = portfolioData.find(
        (item) => item.slug === slug
    );

    // Vérifier si le projet existe
    if (!portfolio) {
        return (
            <div className="container py-5">
                <h1>Réalisation introuvable</h1>
                <Link to="/#id-portfolio">
                    Retour aux réalisations
                </Link>
            </div>
        );
    }

    return (
        <>
            <HeroSingleRealisation portfolio={portfolio} />
            <AboutSinglePortfolio portfolio={portfolio} />
            {portfolio.gallery?.length > 0 && (
                <ApercuSinglePortfolio portfolio={portfolio} />
            )}
            <CtaSinglePortfolio />
        </>
    );
}
