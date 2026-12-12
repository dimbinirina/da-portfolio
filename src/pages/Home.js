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
        </>
    )
}