import React from "react";
import "./styles.css"; // Asegúrate de tener el CSS importado

interface HomeProps {
  userName: string;
}

const Home: React.FC<HomeProps> = ({ userName }) => {
  return (
    <section className="home-container">
      <div className="home-content">
        <h1 className="home-title">✨ Bienvenida/o a BeautyStyle ✨</h1>
        <p className="home-subtitle">
          Hola <span className="username">{userName}</span>, tu estilo comienza aquí.
        </p>
        <p className="home-description">
          En nuestra peluquería, combinamos elegancia, innovación y cuidado para que brilles con confianza.
        </p>

        <div className="home-buttons">
          <button className="btn-primary">Reservar cita</button>
          <button className="btn-secondary">Explorar servicios</button>
        </div>
      </div>
    </section>
  );
};

export default Home;
