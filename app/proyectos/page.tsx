export default function Proyectos() {
  const tarjetaStyle = {
    background: "#FAF8FA",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    marginBottom: "2rem",
  };

  const tituloStyle = {
    color: "#8A4F70",
    fontSize: "1.6rem",
    fontWeight: "700",
    marginBottom: "1rem",
  };

  const parrafoStyle = {
    fontSize: "1.05rem",
    lineHeight: "1.8",
    marginBottom: "1rem",
  };

  return (
    <main style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>

      <section style={tarjetaStyle} className="tarjeta-proyecto">
        <h2 style={tituloStyle}>
          DOUAR TANAFELT: artesanas, emprendedoras y valientes
        </h2>
        <h3
          style={{
            color: "#B58AA3",
            fontSize: "1.2rem",
            fontWeight: "600",
            marginBottom: "1.5rem",
          }}
        >
          Cooperativa Douar Tanafelt de Chaouen (Marruecos)
        </h3>
        <p style={parrafoStyle}>
          Estas mujeres en riesgo de exclusión, con el apoyo de la ONG Codespa
          y la Fundación Banco Santander, crearon hace 13 años una cooperativa
          textil, consiguiendo una certificación de sus productos con el nombre
          de Mendil del Norte. Allí se elaboran tejidos para quienes buscan un
          turismo sostenible y saben apreciar el valor de los productos artesanales.
        </p>
        <p style={parrafoStyle}>
          El trabajo de estas mujeres les permite empoderarse, repercutiendo
          directamente en la mejora de la calidad de vida de sus propias familias
          y, con ello, en la comunidad local.
        </p>

        <img src="/galeria/chaouen/f01.jpg" alt="Cooperativa Chaouen" className="imagen-proyecto" />
        
        <p style={parrafoStyle}>
          En Mujeres Benacantil colaboramos con esta cooperativa a través de la
          compra directa de sus productos artesanales para la elaboración de bolsos.
          Con gran ilusión, en 2023 y 2024 viajamos a Chaouen para conocer el
          proyecto, a su formadora y a las mujeres que lo integran, así como para
          adquirir el material. Posteriormente, el textil nos lo envían por transporte.
          
        </p>
      </section>

      <section style={tarjetaStyle} className="tarjeta-proyecto">
        <h2 style={tituloStyle}>AFROYEYE</h2>
        <p style={parrafoStyle}>
          Esta asociación nace en 2022 con el objetivo de contribuir a la mejora
          de la vida de las personas en situación de pobreza en Benín, fortaleciendo
          y empoderando a las mujeres y niñas, promocionando productos textiles
          artesanales que dan trabajo digno a costureras y contribuyen al desarrollo
          sostenible.
        </p>
        <p style={parrafoStyle}>
          Además, esta entidad cuenta con proyectos educativos y de alfabetización
          para la infancia y para las mujeres, comercio justo, sensibilización y
          voluntariado en el país de origen, así como una tienda física en Madrid,
          donde vende sus productos.
        </p>
        <p style={parrafoStyle}>
          En 2025 nos desplazamos a Madrid para conocer la tienda de la asociación
          y comprar el material textil que elaboran las mujeres de Benín, para que
          las mujeres que participan en nuestro proyecto confeccionen nuevos diseños
          de bolsos.
        </p>
        <img src="/galeria/afroyeye/f01.jpg" alt="Afroyeye" className="imagen-proyecto" />

      </section>

      <section style={tarjetaStyle} className="tarjeta-proyecto">
        <h2 style={tituloStyle}>SERIGRAFÍA</h2>
        <p style={parrafoStyle}>
          Crear para sanar a través de la serigrafía, utilizando frases que
          empoderen a las mujeres y, a la vez, sensibilicen sobre las desigualdades
          existentes.
        </p>
          <img src="/galeria/serigrafia/f03.jpg" alt="Serigrafia" className="imagen-proyecto" />
      </section>
    </main>
  );
}
