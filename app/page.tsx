"use client";

import Link from "next/link";

export default function Home() {
  const buttonStyle = {
    background: "#8A4F70",
    color: "white",
    padding: "0.75rem 1.5rem",
    borderRadius: "12px",
    textDecoration: "none",
    fontWeight: "500",
    display: "inline-block",
    marginTop: "0.5rem",
    transition: "all 0.2s ease",
  };

  const handleHover = (e: any) => {
    e.currentTarget.style.background = "#6F3F5D";
  };

  const handleOut = (e: any) => {
    e.currentTarget.style.background = "#1f2937";
  };

  return (
    <main style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <div
        style={{
          background: "#F8F0F5",
          padding: "3rem",
          borderRadius: "20px",
          marginBottom: "3rem",
          boxShadow: "0 6px 18px rgba(138,79,112,0.12)"
        }}
      >
        {/* Título principal */}
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "0.5rem",
            color: "#8A4F70",
            fontWeight: "700",
          }}
        >
          Mujeres Benacantil
        </h1>

        {/* Título secundario */}
        <h2
          style={{
            fontSize: "1.5rem",
            marginBottom: "2rem",
            color: "#B58AA3",
            fontWeight: "400",
            fontStyle: "italic",
            letterSpacing: "1px"
          }}
        >
“Por un mundo donde seamos socialmente iguales, humanamente diferentes y totalmente libres” <br></br>
(Rosa Luxemburgo)
        </h2>

        {/* Introducción */}
        <p
          style={{
            fontSize: "1.2rem",
            margin: 0,
          }}
        >
Mujeres Benacantil es un espacio de apoyo, creatividad y crecimiento personal donde las mujeres pueden compartir experiencias, desarrollar nuevas habilidades y participar en actividades que favorecen el bienestar, la autonomía y la reconstrucción de proyectos de vida.
<br></br>
<br></br>
El proyecto nace al confluir una maestra y dos trabajadoras sociales en un recurso de acogida para mujeres hijas e hijos que han sufrido violencia de género, donde después de muchos años de experiencia nos damos cuenta que tras el paso por el centro de recuperación es necesario en muchos casos seguir acompañando hacia la inclusión social y laboral a estas mujeres, ya que muchas de ellas cuentan con una escasa red de apoyo, no dominan la lengua, sus recursos económicos son muy limitados así como su formación y experiencia laboral.
<br></br>
<br></br>
Con ello decidimos crear un taller para la formación en costura y confección de bolsos, fundas de gafas, entre otras, siendo estas mujeres las protagonistas del proyecto y con el compromiso de utilizar materia prima elaborada a su vez por otras mujeres en situación de vulnerabilidad o exclusión social.
        </p>
      </div>

      {/* Sección proyectos */}
      <section
        style={{
          marginBottom: "4rem",
          paddingBottom: "2rem",
          borderBottom: "1px solid #E8D7E4",
          background: "#FAF8FA",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <h2
          style={{
            marginBottom: "0.5rem",
            fontWeight: "600",
            color: "#8A4F70",
          }}
        >
          Proyectos
        </h2>
        <p>
          Trabajamos en distintas iniciativas que fomentan la creatividad, la
          inclusión y el apoyo a colectivos locales.
        </p>

        <Link
          href="/proyectos"
          style={buttonStyle}
          onMouseOver={handleHover}
          onMouseOut={handleOut}
        >
          Ver proyectos →
        </Link>
      </section>

      {/* Sección galería */}
      <section
        style={{
          marginBottom: "4rem",
          paddingBottom: "2rem",
          borderBottom: "1px solid #E8D7E4",
          background: "#FAF8FA",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
        }}
      >
        <h2
          style={{
            marginBottom: "0.5rem",
            fontWeight: "600",
            color: "#8A4F70",
          }}
        >
          Productos
        </h2>
        <p>
          Descubre algunos de los productos que elaboramos y que forman parte de
          nuestras actividades.
        </p>

        <Link
          href="/galeria"
          style={buttonStyle}
          onMouseOver={handleHover}
          onMouseOut={handleOut}
        >
          Ver galería →
        </Link>
      </section>

      {/* Cierre */}
      <section>
        <h2
          style={{
            marginBottom: "0.5rem",
            fontWeight: "600",
            color: "#8A4F70",
          }}
        >
          Colabora con nosotros
        </h2>
        <p>
          Si quieres colaborar o saber más sobre nuestras actividades, no dudes
          en contactar con nosotros.
        </p>
      </section>
    </main>
  );
}
