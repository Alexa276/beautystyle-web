import React from "react";
import "./styles.css";

// Importa tus imágenes desde la carpeta
import corte from "./imagenes/cortes.jpg";
import peinado from "./imagenes/peinado.jpg";
import secado from "./imagenes/secado.jpg";
import tintado from "./imagenes/tintado.jpg";
import lavado from "./imagenes/lavado.jpg";
import tinte from "./imagenes/tinte.jpg";

const Gallery: React.FC = () => {
  const images = [corte, peinado, secado, tintado, lavado, tinte];

  return (
    <section className="gallery-container">
      <h1 className="gallery-title">Nuestra Galería</h1>
      <p className="gallery-subtitle">
        Inspírate con algunos de nuestros estilos y transformaciones.
      </p>

      <div className="gallery-grid">
        {images.map((src, index) => (
          <div key={index} className="gallery-item">
            <img src={src} alt={`Galería ${index + 1}`} className="gallery-img" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
