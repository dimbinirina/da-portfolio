
import React, { useEffect, useRef } from "react";
import $ from "jquery";
import "slick-carousel";

import BootstrapLogo from "../assets/images/competence/bootstrap.webp";
import CssLogo from "../assets/images/competence/css3.webp";
import FigmaLogo from "../assets/images/competence/figma.webp";
import HtmlLogo from "../assets/images/competence/html.webp";
import JqueryLogo from "../assets/images/competence/jquery.webp";
import JsLogo from "../assets/images/competence/js.webp";
import MysqlLogo from "../assets/images/competence/mysql.webp";
import PsLogo from "../assets/images/competence/photoshop.webp";
import PhpLogo from "../assets/images/competence/php.webp";
import ReactLogo from "../assets/images/competence/react.webp";
import SassLogo from "../assets/images/competence/sass.webp";
import SymfonyLogo from "../assets/images/competence/symfony.webp";
import WpLogo from "../assets/images/competence/wordpress.webp";

export default function Slick_competence() {

    const sliderRef = useRef(null);

    useEffect(() => {

        const $slider = $(sliderRef.current);

        if (!$slider.hasClass("slick-initialized")) {

            $slider.slick({
                infinite: true,
                slidesToShow: 8,
                slidesToScroll: 1,
                autoplay: true,
                autoplaySpeed: 0,
                arrows: false,
                speed: 3000,
                cssEase: "linear",

                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 3
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 5
                        }
                    }
                ]
            });

        }

        return () => {
            if ($slider.hasClass("slick-initialized")) {
                $slider.slick("unslick");
            }
        };

    }, []);

    return (
        <section className="kl-competence" id="id-competence">
            <div className="container-fluid">

                <div
                    className="kl-list-slide-competence"
                    ref={sliderRef}
                >

                    <div className="kl-item-competence">
                        <img src={BootstrapLogo} className="img-fluid" alt="Bootstrap" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={CssLogo} className="img-fluid" alt="CSS3" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={FigmaLogo} className="img-fluid" alt="Figma" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={HtmlLogo} className="img-fluid" alt="HTML5" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={JqueryLogo} className="img-fluid" alt="jQuery" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={JsLogo} className="img-fluid" alt="JavaScript" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={MysqlLogo} className="img-fluid" alt="MySQL" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={PsLogo} className="img-fluid" alt="Photoshop" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={PhpLogo} className="img-fluid" alt="PHP" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={ReactLogo} className="img-fluid" alt="React JS" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={SassLogo} className="img-fluid" alt="Sass" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={SymfonyLogo} className="img-fluid" alt="Symfony" />
                    </div>

                    <div className="kl-item-competence">
                        <img src={WpLogo} className="img-fluid" alt="WordPress" />
                    </div>

                </div>
            </div>
        </section>
    );
}
