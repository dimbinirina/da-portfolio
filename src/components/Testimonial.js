import { useState } from "react";
import ImgtestimonialHaga from "../assets/images/temoignage/haga.jpg"

export default function Testimonial() {

    const [testimonials, setTestimonials] = useState([
        {
            id: 1,
            content: "Dimbinirina Aimé possède une expertise approfondie de WordPress et adopte une approche très collaborative. Il a su écouter nos besoins parfois vagues et les transformer en une solution sur mesure. Il est réactif et propose toujours des solutions créatives. Je le recommande vivement pour des projets complexes.",
            image: ImgtestimonialHaga,
            name: "Haga Tsihoarana",
            society: "Madagascar Trans Air"
        },
    ]);

    return (
        <section id="id-testimonial" className="kl-testimonial">
            <div className="container">
                <div className="kl-list-testimonial">

                    {testimonials.map((item) => (
                        <div className="kl-item-testimonial" key={item.id}>

                            <p>{item.content}</p>

                            <div className="kl-bloc-info-testimonial">

                                <div className="kl-img-testimonial">
                                    <img
                                        src={item.image}
                                        className="img-fluid"
                                        alt={item.name}
                                    />
                                </div>

                                <div className="kl-info-testimonial">
                                    <h3>{item.name}</h3>
                                    <h4>{item.society}</h4>
                                </div>

                            </div>
                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
