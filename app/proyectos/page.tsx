export default function Proyectos() {
  return (
    <div className="contenedor-pagina">
      {/* Cabecera unificada con Quiénes somos */}
      <section className="tarjeta-presentacion">
        <h1 className="titulo-principal">Nuestros Proyectos</h1>
        <p style={{ fontSize: "1.15rem", margin: 0 }}>
          Iniciativas textiles, comercio justo y talleres creativos que conectan a mujeres artesanas y construyen redes de apoyo mutuo.
        </p>
      </section>

      {/* Proyecto 1 */}
      <article className="tarjeta-seccion">
        <h2 className="titulo-seccion">
          DOUAR TANAFELT: artesanas, emprendedoras y valientes
        </h2>
        <h3 className="subtitulo-seccion">
          Cooperativa Douar Tanafelt de Chaouen (Marruecos)
        </h3>
        <p style={{ marginBottom: "1rem" }}>
          Estas mujeres en riesgo de exclusión, con el apoyo de la ONG Codespa
          y la Fundación Banco Santander, crearon hace 13 años una cooperativa
          textil, consiguiendo una certificación de sus productos con el nombre
          de Mendil del Norte. Allí se elaboran tejidos para quienes buscan un
          turismo sostenible y saben apreciar el valor de los productos artesanales.
        </p>

        <img
          src="/images/inicio03.jpg"
          alt="Cooperativa Chaouen"
          className="imagen-proyecto"
        />

        <p style={{ marginBottom: "1rem" }}>
          El trabajo de estas mujeres les permite empoderarse, repercutiendo
          directamente en la mejora de la calidad de vida de sus propias familias
          y, con ello, en la comunidad local.
        </p>

        <img
          src="/galeria/chaouen/f12.jpg"
          alt="Cooperativa Chaouen"
          className="imagen-proyecto"
        />

        <p style={{ margin: 0 }}>
          En Mujeres Benacantil colaboramos con esta cooperativa a través de la
          compra directa de sus productos artesanales para la elaboración de bolsos.
          Con gran ilusión, en 2023 y 2024 viajamos a Chaouen para conocer el
          proyecto, a su formadora y a las mujeres que lo integran, así como para
          adquirir el material. Posteriormente, el textil nos lo envían por transporte.
        </p>
      </article>

      {/* Proyecto 2 */}
      <article className="tarjeta-seccion">
        <h2 className="titulo-seccion">AFROYEYE</h2>
        <p style={{ marginBottom: "1rem" }}>
          Esta asociación nace en 2022 con el objetivo de contribuir a la mejora
          de la vida de las personas en situación de pobreza en Benín, fortaleciendo
          y empoderando a las mujeres y niñas, promocionando productos textiles
          artesanales que dan trabajo digno a costureras y contribuyen al desarrollo
          sostenible.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          Además, esta entidad cuenta con proyectos educativos y de alfabetización
          para la infancia y para las mujeres, comercio justo, sensibilización y
          voluntariado en el país de origen, así como una tienda física en Madrid,
          donde vende sus productos.
        </p>
        <img
          src="/galeria/afroyeye/f11.jpg"
          alt="Cooperativa Chaouen"
          className="imagen-proyecto"
        />
        <p style={{ marginBottom: "1rem" }}>
          En 2025 nos desplazamos a Madrid para conocer la tienda de la asociación
          y comprar el material textil que elaboran las mujeres de Benín, para que
          las mujeres que participan en nuestro proyecto confeccionen nuevos diseños
          de bolsos.
        </p>
      </article>

      {/* Proyecto 3 */}
      <article className="tarjeta-seccion">
        <h2 className="titulo-seccion">SERIGRAFÍA</h2>
        <p style={{ marginBottom: "1rem" }}>
          Crear para sanar a través de la serigrafía, utilizando frases que
          empoderen a las mujeres y, a la vez, sensibilicen sobre las desigualdades
          existentes.
        </p>
        <img
          src="/galeria/serigrafia/f03.jpg"
          alt="Serigrafía"
          className="imagen-proyecto"
        />
      </article>
    </div>
  );
}
