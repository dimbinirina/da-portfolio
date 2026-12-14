import React from "react";
import Slick_competence from "../components/Slick_competence";
import Hero from "../components/Hero";
import CreateDesign from "../components/CreateDesign"
import AboutSection from "../components/AboutSection";
import Service from "../components/Service";
import OfferSection from "../components/OfferSection";
import ForWhom from "../components/ForWhom";
import Process from "../components/Process";
import WhyMe from "../components/WhyMe";
import SectionPortfolio from "../components/SectionPortfolio";
import Testimonial from "../components/Testimonial";
import SectionTarif from "../components/SectionTarif";
import SectionFaq from "../components/SectionFaq";
import CtaFinalHome from "../components/CtaFinalHome";

export default function Home() {
    return ( 
        <>      
            <Hero />
            <Slick_competence />
            <CreateDesign />
            <AboutSection />
            <Service />
            <OfferSection />
            <ForWhom />
            <Process />
            <WhyMe />
            <SectionPortfolio />
            <Testimonial />
            <SectionTarif />
            <SectionFaq />
            <CtaFinalHome />
        </>
    )
}