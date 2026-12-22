import Link from "next/link";

export default function Home() {
  return (
    <div className="contenedor-pagina">
      {/* Cabecera / Presentación */}
      <section className="tarjeta-presentacion">
        <h1 className="titulo-principal">Mujeres Benacantil</h1>

        <h2 className="subtitulo-principal">
          “Por un mundo donde seamos socialmente iguales, humanamente diferentes y totalmente libres” <br />
          (Rosa Luxemburgo)
        </h2>

        <p style={{ fontSize: "1.15rem", marginBottom: "1.25rem" }}>
          Mujeres Benacantil es un espacio de apoyo, creatividad y crecimiento personal donde las mujeres pueden compartir experiencias, desarrollar nuevas habilidades y participar en actividades que favorecen el bienestar, la autonomía y la reconstrucción de proyectos de vida.
        </p>

        <p style={{ fontSize: "1.15rem", marginBottom: "1.25rem" }}>
          El proyecto nace al confluir una maestra y dos trabajadoras sociales en un recurso de acogida para mujeres, hijas e hijos que han sufrido violencia de género, donde después de muchos años de experiencia nos damos cuenta de que tras el paso por el centro de recuperación es necesario en muchos casos seguir acompañando hacia la inclusión social y laboral a estas mujeres, ya que muchas de ellas cuentan con una escasa red de apoyo, no dominan la lengua y sus recursos económicos, formación y experiencia laboral son muy limitados.
        </p>

        <img
          src="/images/inicio01.jpg"
          alt="Inicio"
          className="imagen-proyecto"
        />

        <p style={{ fontSize: "1.15rem", margin: 0 }}>
          Con ello decidimos crear un taller para la formación en costura y confección de bolsos, fundas de gafas, entre otras piezas, siendo estas mujeres las protagonistas del proyecto y con el compromiso de utilizar materia prima elaborada a su vez por otras mujeres en situación de vulnerabilidad o exclusión social.
        </p>
      </section>

      {/* Enlace a Proyectos */}
      <section className="tarjeta-seccion">
        <h2 className="titulo-seccion">Proyectos</h2>
        <p>
          Trabajamos en distintas iniciativas que fomentan la creatividad, la
          inclusión y el apoyo a colectivos locales e internacionales.
        </p>

        <Link href="/proyectos">
        <img
          src="/images/inicio02.jpg"
          alt="Inicio"
          className="imagen-proyecto"
        />
        </Link>

        <Link href="/proyectos" className="btn-benacantil">
          Ver proyectos →
        </Link>
      </section>

      {/* Enlace a Galería */}
      <section className="tarjeta-seccion">
        <h2 className="titulo-seccion">Productos</h2>
        <p>
          Descubre algunos de los productos que elaboramos y que forman parte de
          nuestras actividades.
        </p>

        <Link href="/galeria">
        <img
          src="/galeria/mas/f03.jpg"
          alt="Inicio"
          className="imagen-proyecto"
        />
        </Link>

        <Link href="/galeria" className="btn-benacantil">
          Ver galería →
        </Link>
      </section>

      {/* Cierre */}
      <section className="tarjeta-seccion">
        <h2 className="titulo-seccion">Colabora con nosotras</h2>
        <p>
          Si quieres colaborar o saber más sobre nuestras actividades, no dudes
          en contactar con nosotras.
        </p>
        <Link href="/contacto" className="btn-benacantil">
          Contacto →
        </Link>
      </section>
    </div>
  );
}
