import React from "react";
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
    return (
        
        <section className="kl-competence" id="id-competence">
            <div className="container-fluid">
                <div className="kl-list-slide-competence">

                    <div className="kl-item-competence">
                        <img
                            src={BootstrapLogo}
                            className="img-fluid"
                            alt="Bootstrap"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={CssLogo}
                            className="img-fluid"
                            alt="CSS3"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={FigmaLogo}
                            className="img-fluid"
                            alt="Figma"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={HtmlLogo}
                            className="img-fluid"
                            alt="HTML5"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={JqueryLogo}
                            className="img-fluid"
                            alt="jQuery"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={JsLogo}
                            className="img-fluid"
                            alt="Javascript"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={MysqlLogo}
                            className="img-fluid"
                            alt="MySql"
                        />
                    </div>

                    <div className="kl-item-competence">
                        <img
                            src={PsLogo}
                            className="img-fluid"
                            alt="Photoshop"
                        />
                    </div>
                    <div className="kl-item-competence">
                        <img
                            src={PhpLogo}
                            className="img-fluid"
                            alt="Php"
                        />
                    </div>
                    <div className="kl-item-competence">
                        <img
                            src={ReactLogo}
                            className="img-fluid"
                            alt="React Js"
                        />
                    </div>
                    <div className="kl-item-competence">
                        <img
                            src={SassLogo}
                            className="img-fluid"
                            alt="Sass"
                        />
                    </div>
                    <div className="kl-item-competence">
                        <img
                            src={SymfonyLogo}
                            className="img-fluid"
                            alt="Symfony"
                        />
                    </div>
                    <div className="kl-item-competence">
                        <img
                            src={WpLogo}
                            className="img-fluid"
                            alt="WordPress"
                        />
                    </div>

                </div>
            </div>
        </section>
    )
}