import HeroAbout from "../components/HeroAbout";
import Slick_competence from "../components/Slick_competence";
import Resume from "../components/Resume";
import IntroAbout from "../components/IntroAbout";
import EtapeCle from "../components/EtapeCle";
import GuideProject from "../components/GuideProject";
import Testimonial from "../components/Testimonial";
import CtaFinalHome from "../components/CtaFinalHome";

export default function About() {
    return ( 
        <>      
            <HeroAbout />
            <Slick_competence />
            <Resume />
            <IntroAbout />
            <EtapeCle />
            <GuideProject />
            <Testimonial />
            <CtaFinalHome />
        </>
    )
}