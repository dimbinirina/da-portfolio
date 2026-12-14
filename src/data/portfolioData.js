/* =====================================
   IMPORTS - IMAGES PORTFOLIO
===================================== */
import PortfolioParlonsCompta from "../assets/images/realisation/parlonscompta.webp";
import PortfolioCkom9 from "../assets/images/realisation/ckom9-1.webp";
import PortofioManasoa from "../assets/images/realisation/manasoa (1).webp";
import PortfolioLegalant from "../assets/images/realisation/le-galant.webp";
import PortfolioMta from "../assets/images/realisation/mta-1.webp";
import PortfolioMoneytech from "../assets/images/realisation/moneytech.webp";


/* =====================================
   IMPORTS - HERO IMAGES
===================================== */

import HeroParlonsCompta from "../assets/images/hero-single-portfolio/parlons-compta.webp";
import HeroCkom9 from "../assets/images/hero-single-portfolio/ckom9-2.webp";
import HeroLegalant from "../assets/images/hero-single-portfolio/hero-legalant.webp";
import HeroMta from "../assets/images/hero-single-portfolio/hero-mta.webp";
import HeroManasoa from "../assets/images/hero-single-portfolio/manasoa-1.webp";
import HeroMoneytech from "../assets/images/hero-single-portfolio/monetech.webp";


/* =====================================
   IMPORTS - TECHNOLOGIES
===================================== */

import WordPressIcon from "../assets/images/competence/wordpress.webp";
import ACFIcon from "../assets/images/competence/ACF.webp";
import PHPIcon from "../assets/images/competence/php.webp";
import JSIcon from "../assets/images/competence/js.webp";
import BSIcon from "../assets/images/competence/bootstrap.webp";
import HTMLIcon from "../assets/images/competence/html.webp";
import CSSIcon from "../assets/images/competence/html.webp";
import ElementorIcon from "../assets/images/competence/elementor.webp";
import WooCommerceIcon from "../assets/images/competence/woocommerce.webp";


/* =====================================
   IMPORTS - APERCU
===================================== */

import ApercuPackConseil from "../assets/images/apercu-site/pack-conseil.webp";
import ApercuSidebarBlog from "../assets/images/apercu-site/sidebar-blog.webp";
import ApercuSingleBlog from "../assets/images/apercu-site/single-blog.webp";
import ApercuHeroCkom9 from "../assets/images/apercu-site/hero-ckom9.webp";
import ApercuServiceCkom9 from "../assets/images/apercu-site/service-ckom9.webp";
import ApercuMetierCkom9 from "../assets/images/apercu-site/metier-ckom9.webp";
import ApercuHeroManasoa from "../assets/images/apercu-site/hero-manasoa.webp";
import ApercuAproposManasoa from "../assets/images/apercu-site/apropos-manasoa.webp";
import ApercuServiceManasoa from "../assets/images/apercu-site/service-manasoa.webp";
import ApercuContactManasoa from "../assets/images/apercu-site/contact-manasoa.webp";
import ApercuAccueilLegalant from "../assets/images/apercu-site/accueil-legalant.webp";
import ApercuCuisineLegalant from "../assets/images/apercu-site/couteau-de-cuisine.webp";
import ApercuVillesLegalant from "../assets/images/apercu-site/nos-ville.webp";
import ApercuBlogLegalant from "../assets/images/apercu-site/blog.webp";
import ApercuAccueilMTA from "../assets/images/apercu-site/Accueil.webp";
import ApercuServicesMTA from "../assets/images/apercu-site/services.webp";
import ApercuAProposMTA from "../assets/images/apercu-site/A-propos.webp";
import ApercuCircuitsMTA from "../assets/images/apercu-site/circuits.webp";
import ApercuAccueilMoneytech from "../assets/images/apercu-site/Accueil-1.webp";
import ApercuAProposMoneytech from "../assets/images/apercu-site/A-propos-1.webp";
import ApercuServicesMoneytech from "../assets/images/apercu-site/services-1.webp";
import ApercuContactMoneytech from "../assets/images/apercu-site/Contact.webp";

/* =====================================
   DONNEES PORTFOLIO
===================================== */

const portfolioData = [

    {
        id: 1,
        slug: "parlons-compta",
        title: "Parlons Compta",
        subtitle: "Site Vitrine",
        category: "WordPress",

        // Image de la vignette Portfolio
        image: PortfolioParlonsCompta,

        // HERO
        heroImage: HeroParlonsCompta,
        heroImageAlt: "Site web Parlons Compta",

        description: "Mise à jour de contenu, création d'un Template avec ACF Pro « Pack Conseil » pour la page d'accueil et la page tarifs, et développement d'une sidebar dynamique par catégorie pour le blog d'un cabinet d'expertise comptable basé à Bruxelles.",

        // TECHNOLOGIES
        technologies: [
            {
                name: "wordpress",
                image: WordPressIcon,
                alt: "WordPress"
            },
            {
                name: "ACF",
                image: ACFIcon,
                alt: "ACF"
            },
            {
                name: "php",
                image: PHPIcon,
                alt: "PHP"
            },
            {
                name: "Javascript",
                image: JSIcon,
                alt: "Javascript"
            }
        ],

        website: "https://parlonscompta.be/",

        // A PROPOS
        about: [
            "Parlons Compta est un cabinet d’expertise comptable et fiscale digitalisé (Gold Partner Odoo), basé à Bruxelles, Zaventem et en Wallonie. Le site avait besoin d’une mise à jour de contenu pour mieux refléter son positionnement, ainsi que de nouveaux modules éditoriaux flexibles pour présenter ses offres de conseil et structurer son blog.",

            "Je suis intervenu sur trois axes : l’actualisation des contenus existants, la création d’un template ACF Pro réutilisable pour la section « Pack Conseil » (accueil + page tarifs), et la mise en place d’une sidebar de navigation par catégorie sur le blog et les articles."
        ],

        tasks: [
            "Mise à jour et harmonisation du contenu du site",
            "Template ACF Pro pour la section « Pack Conseil »",
            "Section synchronisée entre l'accueil et la page tarifs",
            "Sidebar catégories sur la page blog",
            "Sidebar catégories sur le détail des articles",
            "Contenu 100% éditable sans intervention développeur"
        ],

        // FONCTIONNALITES
        features: [
            {
                icon: "bi-file-earmark-fill",
                title: "Mise à jour",
                subtitle: "de contenu"
            },
            {
                icon: "bi-layers-fill",
                title: "Template",
                subtitle: "Pack Conseil"
            },
            {
                icon: "bi-card-list",
                title: "Champs 100%",
                subtitle: "personnalisables"
            },
            {
                icon: "bi-layout-sidebar-inset-reverse",
                title: "Sidebar",
                subtitle: "catégories blog"
            },
            {
                icon: "bi-layout-sidebar-inset-reverse",
                title: "Sidebar",
                subtitle: "sur les articles"
            },
            {
                icon: "bi-gear-fill",
                title: "Interface d'administration",
                subtitle: "facile à gérer"
            }
        ],

        // APERCU DU SITE
        gallery: [
            {
                image: ApercuPackConseil,
                alt: "Template Pack Conseil",
                caption: "Template Pack conseil"
            },
            {
                image: ApercuSidebarBlog,
                alt: "Sidebar catégorie blog",
                caption: "Sidebar catégorie blog"
            },
            {
                image: ApercuSingleBlog,
                alt: "Détail blog sidebar",
                caption: "Détail blog sidebar"
            }
        ]
    },
    
    {
        id: 2,
        slug: "ckom9",
        title: "CKOM9",
        subtitle: "Site One page",
        category: "WordPress",

        // Images
        image: PortfolioCkom9,
        alt: "Site vitrine CKOM9",
        heroImage: HeroCkom9,
        heroImageAlt: "Page d'accueil du site CKOM9",

        // Description principale
        description: "Création d'un site one page WordPress sur mesure pour CKOM9, entreprise de nettoyage et d'entretien de bâtiments basée à Tournan-en-Brie. Un site rapide, responsive et entièrement administrable, développé à partir d'une maquette fournie.",

        // Site externe
        website: "https://ckom9-tournan-en-brie.fr/",

        // Technologies utilisées
        technologies: [
            {
                name: "WordPress",
                image: WordPressIcon,
                alt: "WordPress"
            },
            {
                name: "PHP",
                image: PHPIcon,
                alt: "PHP"
            },
            {
                name: "ACF",
                image: ACFIcon,
                alt: "ACF"
            },
            {
                name: "Bootstrap",
                image: BSIcon,
                alt: "Bootstrap 5"
            }
        ],

        // Présentation du projet
        about: [
            "CKOM9 avait besoin d'un site vitrine one page pour présenter ses services de nettoyage et d'entretien de locaux professionnels, publics et privés, et donner une image professionnelle et moderne à l'entreprise.",

            "J'ai développé un site WordPress sur mesure à partir d'une maquette, intégré en PHP et Bootstrap 5, avec l'ensemble du contenu administrable via des champs ACF, pour une autonomie totale de mise à jour côté client."
        ],

        // Tâches réalisées
        tasks: [
            "Intégration fidèle de la maquette en one page",
            "Site 100% responsive (mobile, tablette, desktop)",
            "Tous les éléments administrables via ACF",
            "SEO de base (balises, structure, méta-données)",
            "Site optimisé pour la performance",
            "Développement sur mesure en PHP / Bootstrap 5"
        ],

        // Fonctionnalités clés
        features: [
            {
                icon: "bi-palette",
                title: "Intégration",
                subtitle: "fidèle à la maquette fournie"
            },
            {
                icon: "bi-phone",
                title: "Responsive",
                subtitle: "design"
            },
            {
                icon: "bi-sliders",
                title: "Contenu 100%",
                subtitle: "administrable"
            },
            {
                icon: "bi-file-earmark-code",
                title: "SEO de base",
                subtitle: "Structure HTML sémantique"
            },
            {
                icon: "bi-speedometer2",
                title: "Performance",
                subtitle: "optimisée"
            },
            {
                icon: "bi-sliders2",
                title: "Interface d'administration",
                subtitle: "facile à gérer"
            }
        ],

        // Galerie du projet
        gallery: [
            {
                image: ApercuHeroCkom9,
                alt: "Aperçu de la section Hero CKOM9",
                caption: "Hero"
            },
            {
                image: ApercuServiceCkom9,
                alt: "Aperçu de la section Services CKOM9",
                caption: "Service"
            },
            {
                image: ApercuMetierCkom9,
                alt: "Aperçu de la section Métiers CKOM9",
                caption: "Métier"
            }
        ]
    },
    {
        id: 3,
        slug: "manasoa-rondro",
        title: "Manasoa Rondro",
        subtitle: "Site Portfolio One Page",
        category: "PSD to HTML/CSS",

        // Images
        image: PortofioManasoa,
        alt: "Site portfolio Manasoa Rondro",
        heroImage: HeroManasoa,
        heroImageAlt: "Page d'accueil du site Manasoa Rondro",

        // Description principale
        description: "Intégration HTML/CSS/Bootstrap/JS d'un site portfolio one page pour une assistante de direction et administrative freelance, afin de présenter ses services, son parcours et ses offres d'accompagnement à distance.",

        // Site externe
        website: "https://manasoa-rondro.netlify.app/",

        // Technologies utilisées
        technologies: [
            {
                name: "HTML",
                image: HTMLIcon,
                alt: "HTML"
            },
            {
                name: "CSS",
                image: CSSIcon,
                alt: "CSS3"
            },
            {
                name: "Bootstrap",
                image: BSIcon,
                alt: "Bootstrap 3"
            },
            {
                name: "Javascript",
                image: JSIcon,
                alt: "Javascript"
            }
        ],

        // Présentation du projet
        about: [
            "Manasoa Rondro, assistante de direction et administrative freelance avec plus de 10 ans d'expérience, avait besoin d'un site portfolio pour présenter son activité, ses services et convaincre dirigeants, entrepreneurs et PME de faire appel à son accompagnement à distance.",

            "J'ai intégré un site one page en HTML/CSS/Bootstrap et JavaScript, structuré autour de son parcours, ses domaines d'expertise, sa méthode de travail et ses offres, avec un formulaire de contact et une prise de rendez-vous en ligne."
        ],

        // Tâches réalisées
        tasks: [
            "Intégration HTML/CSS/Bootstrap/JS à partir d'une maquette",
            "Site 100% responsive (mobile, tablette, desktop)",
            "Navigation one page fluide par ancres",
            "Intégration des sections À propos, Services, Méthode et Offres",
            "Intégration de la prise de rendez-vous (Calendly)",
            "Liens directs email, WhatsApp et réseaux sociaux"
        ],

        // Fonctionnalités clés
        features: [
            {
                icon: "bi-code-slash",
                title: "Intégration",
                subtitle: "HTML/CSS/Bootstrap/JS"
            },
            {
                icon: "bi-phone",
                title: "Responsive",
                subtitle: "design"
            },
            {
                icon: "bi-signpost-split",
                title: "Navigation",
                subtitle: "par ancres"
            },
            {
                icon: "bi-grid",
                title: "Présentation",
                subtitle: "des services"
            },
            {
                icon: "bi-layers",
                title: "Section",
                subtitle: "structurée"
            },
            {
                icon: "bi-calendar-check",
                title: "Prise",
                subtitle: "de rendez-vous"
            }
        ],

        // Galerie du projet
        gallery: [
            {
                image: ApercuHeroManasoa,
                alt: "Aperçu de la section Hero Manasoa Rondro",
                caption: "Hero"
            },
            {
                image: ApercuAproposManasoa,
                alt: "Aperçu de la section À propos Manasoa Rondro",
                caption: "À propos"
            },
            {
                image: ApercuServiceManasoa,
                alt: "Aperçu de la section Services Manasoa Rondro",
                caption: "Services"
            },
            {
                image: ApercuContactManasoa,
                alt: "Aperçu de la section Contact Manasoa Rondro",
                caption: "Contact"
            }
        ]
    },
        {
        id: 4,
        slug: "le-galant",
        title: "Le galant",
        subtitle: "Site E-commerce",
        category: "WooCommerce",

        // Images
        image: PortfolioLegalant,
        alt: "Site e-commerce Le Galant",
        heroImage: HeroLegalant,
        heroImageAlt: "Page d'accueil du site Le Galant",

        // Description principale
        description: "Intégration WordPress/Elementor pour Le Galant, coutellerie artisanale française basée à Serrières. Un site vitrine et boutique en ligne complet, pensé pour présenter le savoir-faire de la maison et faciliter la commande de couteaux artisanaux.",

        // Site externe
        website: "https://www.legalant.fr/",

        // Technologies utilisées
        technologies: [
            {
                name: "WordPress",
                image: WordPressIcon,
                alt: "WordPress"
            },
            {
                name: "ACF",
                image: ACFIcon,
                alt: "Advanced Custom Fields"
            },
            {
                name: "Elementor",
                image: ElementorIcon,
                alt: "Elementor"
            },
            {
                name: "WooCommerce",
                image: WooCommerceIcon,
                alt: "WooCommerce"
            }
        ],

        // Présentation du projet
        about: [
            "Le Galant, coutellerie artisanale française installée à Serrières, avait besoin d'un site à la hauteur de son savoir-faire : une boutique en ligne fluide pour vendre ses couteaux pliants, de table et de cuisine, un blog pour valoriser son expertise, et des pages dédiées pour toucher une audience locale ville par ville.",

            "J'ai intégré l'ensemble des pages clés du site sous WordPress avec Elementor et ACF, mis en place le tunnel de commande WooCommerce et le plugin de livraison associé, ainsi que les templates du blog et des pages « Nos villes »."
        ],

        // Tâches réalisées
        tasks: [
            "Intégration de la page d'accueil sous Elementor",
            "Intégration de la page « Nos couteaux » (catégories et collections)",
            "Intégration des pages « Nos villes »",
            "Mise en place du formulaire de commande WooCommerce",
            "Intégration d'un plugin de livraison",
            "Création des templates du blog et des articles sous Elementor"
        ],

        // Fonctionnalités clés
        features: [
            {
                icon: "bi-cart-check",
                title: "Formulaire de commande",
                subtitle: "WooCommerce"
            },
            {
                icon: "bi-truck",
                title: "Plugin",
                subtitle: "de livraison intégré"
            },
            {
                icon: "bi-layout-split",
                title: "Templates",
                subtitle: "construits sous Elementor"
            },
            {
                icon: "bi-phone",
                title: "Responsive",
                subtitle: "design"
            },
            {
                icon: "bi-search",
                title: "SEO",
                subtitle: "de base"
            },
            {
                icon: "bi-speedometer2",
                title: "Interface d'administration",
                subtitle: "facile à gérer"
            }
        ],

        // Galerie du projet
        gallery: [
            {
                image: ApercuAccueilLegalant,
                alt: "Aperçu de la page d'accueil Le Galant",
                caption: "Accueil"
            },
            {
                image: ApercuCuisineLegalant,
                alt: "Aperçu des couteaux de cuisine Le Galant",
                caption: "Couteaux de cuisine"
            },
            {
                image: ApercuVillesLegalant,
                alt: "Aperçu de la page Nos villes Le Galant",
                caption: "Nos villes"
            },
            {
                image: ApercuBlogLegalant,
                alt: "Aperçu du blog Le Galant",
                caption: "Blog"
            }
        ]
    },
        {
        id: 5,
        slug: "madagascar-trans-air",
        title: "MTA – Madagascar Trans Air",
        subtitle: "Site Vitrine",
        category: "WordPress",

        // Images
        image: PortfolioMta,
        alt: "Site vitrine Madagascar Trans Air",
        heroImage: HeroMta,
        heroImageAlt: "Page d'accueil du site Madagascar Trans Air",

        // Description principale
        description: "Création d'un site vitrine WordPress sur mesure pour MTA, compagnie aérienne agréée par l'Aviation Civile de Madagascar, spécialisée dans l'aviation d'affaires, le transport privé, le fret aérien et l'évacuation sanitaire.",

        // Site externe
        website: "https://mta.mg/",

        // Technologies utilisées
        technologies: [
            { name: "WordPress", image: WordPressIcon, alt: "WordPress" },
            { name: "PHP", image: PHPIcon, alt: "PHP" },
            { name: "ACF", image: ACFIcon, alt: "ACF" },
            { name: "JavaScript", image: JSIcon, alt: "JavaScript" }
        ],

        // Présentation du projet
        about: [
            "MTA (Madagascar Trans Air), compagnie aérienne basée à Ivato, avait besoin d'un site vitrine à la hauteur de son expertise pour présenter ses services de vols privés à la demande, de fret aérien, de vols d'affaires et d'évacuations sanitaires, tout en inspirant confiance et professionnalisme.",

            "J'ai développé un site WordPress sur mesure à partir d'une maquette fournie, avec une gestion de contenu entièrement pilotée par ACF, pour permettre à l'équipe de mettre à jour ses pages (services, flotte, contact) en toute autonomie."
        ],

        // Tâches réalisées
        tasks: [
            "Développement sur mesure à partir de la maquette fournie",
            "Gestion des pages via des champs ACF",
            "Site 100% responsive (mobile, tablette, desktop)",
            "SEO de base (structure, balises, méta-données)",
            "Optimisation des performances du site",
            "Création de pages dédiées par service (aviation d'affaires, fret, tourisme, EVASAN)"
        ],

        // Fonctionnalités clés
        features: [
            {
                icon: "bi-gear-wide-connected",
                title: "Développement",
                subtitle: "sur mesure"
            },
            {
                icon: "bi-bounding-box",
                title: "Intégration",
                subtitle: "fidèle à la maquette fournie"
            },
            {
                icon: "bi-ui-checks-grid",
                title: "Gestion",
                subtitle: "des pages via ACF"
            },
            {
                icon: "bi-phone",
                title: "Responsive",
                subtitle: "design"
            },
            {
                icon: "bi-search",
                title: "SEO",
                subtitle: "de base"
            },
            {
                icon: "bi-speedometer2",
                title: "Performance",
                subtitle: "optimisée"
            }
        ],

        // Galerie du projet
        gallery: [
            {
                image: ApercuAccueilMTA,
                alt: "Page d'accueil du site Madagascar Trans Air",
                caption: "Accueil"
            },
            {
                image: ApercuServicesMTA,
                alt: "Présentation des services de Madagascar Trans Air",
                caption: "Services"
            },
            {
                image: ApercuAProposMTA,
                alt: "Présentation de Madagascar Trans Air",
                caption: "À propos"
            },
            {
                image: ApercuCircuitsMTA,
                alt: "Présentation des circuits proposés par MTA",
                caption: "Circuits"
            }
        ]
    },
        {
        id: 6,
        slug: "moneytech",
        title: "Moneytech",
        subtitle: "Site Vitrine",
        category: "WordPress",

        // Images
        image: PortfolioMoneytech,
        alt: "Site vitrine Moneytech",
        heroImage: HeroMoneytech,
        heroImageAlt: "Page d'accueil du site Moneytech",

        // Description principale
        description: "Création d'un site vitrine sur mesure pour Moneytech, société malgache spécialisée dans les solutions de banque électronique : paiement par carte à puce, terminaux de paiement, contrôle d'accès et transfert d'argent en temps réel.",

        // Site externe
        website: "https://www.moneytech.mg/",

        // Technologies utilisées
        technologies: [
            { name: "WordPress", image: WordPressIcon, alt: "WordPress" },
            { name: "ACF", image: ACFIcon, alt: "ACF" },
            { name: "HTML", image: HTMLIcon, alt: "HTML" },
            { name: "JavaScript", image: JSIcon, alt: "JavaScript" }
        ],

        // Présentation du projet
        about: [
            "Moneytech accompagne les banques, entreprises et institutions financières dans l'adoption de solutions de banque électronique. Le site avait besoin d'une vitrine claire pour présenter ses différentes solutions (paiement privatif, contrôle d'accès, transfert d'argent) et rassurer une clientèle exigeante de professionnels de la finance.",

            "J'ai intégré les maquettes fournies en HTML/CSS/Bootstrap et JavaScript, puis mis en place une gestion de contenu via ACF pour permettre à l'équipe de mettre à jour ses pages en toute autonomie."
        ],

        // Tâches réalisées
        tasks: [
            "Création d'un site vitrine sur mesure",
            "Intégration des maquettes en HTML/CSS/Bootstrap/JavaScript",
            "Gestion des pages via des champs ACF",
            "Site 100% responsive (mobile, tablette, desktop)",
            "Création de pages dédiées par solution (paiement, contrôle d'accès, transfert d'argent)",
            "Contenu éditable sans intervention du développeur"
        ],

        // Fonctionnalités clés
        features: [
            {
                icon: "bi-gear-wide-connected",
                title: "Développement",
                subtitle: "sur mesure"
            },
            {
                icon: "bi-ui-checks-grid",
                title: "Gestion",
                subtitle: "des pages via ACF"
            },
            {
                icon: "bi-phone",
                title: "Responsive",
                subtitle: "design"
            },
            {
                icon: "bi-search",
                title: "SEO",
                subtitle: "de base"
            },
            {
                icon: "bi-speedometer2",
                title: "Performance",
                subtitle: "optimisée"
            },
            {
                icon: "bi-speedometer",
                title: "Interface d'administration",
                subtitle: "facile à gérer"
            }
        ],

        // Galerie du projet
        gallery: [
            {
                image: ApercuAccueilMoneytech,
                alt: "Page d'accueil du site Moneytech",
                caption: "Accueil"
            },
            {
                image: ApercuAProposMoneytech,
                alt: "Page à propos de Moneytech",
                caption: "À propos"
            },
            {
                image: ApercuServicesMoneytech,
                alt: "Présentation des services Moneytech",
                caption: "Services"
            },
            {
                image: ApercuContactMoneytech,
                alt: "Page de contact Moneytech",
                caption: "Contact"
            }
        ]
    }


];

export default portfolioData;
