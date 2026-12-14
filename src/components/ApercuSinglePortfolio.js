
import { useEffect } from "react";
import GLightbox from "glightbox";
import "glightbox/dist/css/glightbox.min.css";

export default function ApercuSingleRealisation({ portfolio }) {

    useEffect(() => {
        const lightbox = GLightbox({
            selector: ".glightbox",
            touchNavigation: true,
            loop: true,
            zoomable: true
        });

        // Nettoyage lors du démontage du composant
        return () => {
            lightbox.destroy();
        };

    }, [portfolio]);

    if (!portfolio.gallery?.length) return null;

    return (
        <section className="kl-apercu">
            <div className="container">

                <h2 className="kl-title-realisation">
                    Aperçu du site
                </h2>

                <div className="row">

                    {portfolio.gallery.map((item, index) => (
                        <div className="col-md-3" key={index}>
                            <div className="kl-bloc-img-apercu">

                                <a
                                    href={item.image}
                                    className="glightbox"
                                    data-gallery={`portfolio-${portfolio.slug}`}
                                >
                                    <img
                                        src={item.image}
                                        className="img-fluid"
                                        alt={item.alt}
                                    />
                                </a>

                                <div className="kl-lengede-apercu">
                                    <h3>{item.caption}</h3>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
