import React from "react";
import "./styles.css";

const About: React.FC = () => {
  return (
    <section className="about-container">
      <div className="about-content">
        <h1 className="about-title">Sobre Nosotros</h1>
        <p className="about-text">
          En <span className="brand-name">BeautyStyle</span>, creemos que cada persona merece brillar con su propio estilo. 
          Somos una peluquería moderna que combina creatividad, innovación y cuidado profesional para ofrecerte 
          una experiencia única.
        </p>
        <p className="about-text">
          Nuestro equipo de expertos está dedicado a resaltar tu belleza natural a través de cortes, coloraciones 
          y tratamientos de alta calidad, utilizando productos de primera línea y técnicas actuales.
        </p>

        <div className="about-values">
          <div className="value-card">
            <h3>✨ Elegancia</h3>
            <p>Diseñamos cada look con equilibrio, detalle y sofisticación.</p>
          </div>
          <div className="value-card">
            <h3>💇‍♀️ Innovación</h3>
            <p>Adoptamos las últimas tendencias para ofrecerte un estilo actual y personalizado.</p>
          </div>
          <div className="value-card">
            <h3>💖 Confianza</h3>
            <p>Tu satisfacción es nuestra prioridad. Queremos que salgas radiante y segura.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
