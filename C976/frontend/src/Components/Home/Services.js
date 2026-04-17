import React from "react";
import { Link } from "react-router-dom";
import imgConvert from "../../Assets/convert.png";
import imgLearnSign from "../../Assets/learn-sign.jpg";
import imgVideos from "../../Assets/videos.png";

function Services() {
  const services = [
    {
      title: "AI-Powered Chat Translation",
      description:
        "Real-time multilingual chat translation powered by advanced LLM. Communicate seamlessly across languages with intelligent tone modification and emotion intelligence for inclusive conversations.",
      image: imgConvert,
      link: "/sign-kit/chat",
    },
    {
      title: "Multimodal Communication",
      description:
        "Experience next-generation chat with multimodal input support. Use text, voice, or sign language inputs with our AI system that adapts to your communication style and preferences.",
      image: imgLearnSign,
      link: "/sign-kit/chat",
    },
    {
      title: "Inclusive Communication Hub",
      description:
        "A comprehensive platform for accessible communication. Features real-time translation, adaptive signals for cognitive load, sarcasm detection, and relationship-aware tone adjustments.",
      image: imgVideos,
      link: "/sign-kit/chat",
    },
  ];

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center section-header">
            <h2 className="section-title">
              Our <span className="highlight">Services</span>
            </h2>
            <div className="section-divider">
              <div className="divider-line"></div>
              <div className="divider-icon">
                <i className="fas fa-comments"></i>
              </div>
              <div className="divider-line"></div>
            </div>
            <p className="section-description">
              A comprehensive AI-powered communication toolkit designed to empower
              inclusive conversations. Explore our carefully crafted features that make
              multilingual and multimodal communication intuitive and enjoyable. We've wrapped everything
              you need in one beautiful package!
            </p>
          </div>
        </div>

        <div className="row services-grid">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="service-card">
                <div className="card-image-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="card-image"
                  />
                  <div className="image-overlay"></div>
                </div>
                <div className="card-content">
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.description}</p>
                  <Link to={service.link} className="service-button">
                    Explore Now <i className="fas fa-arrow-right ml-2"></i>
                  </Link>
                </div>
                <div className="card-corner">
                  <span>0{index + 1}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
