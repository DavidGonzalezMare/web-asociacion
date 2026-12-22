import Link from "next/link";

const categorias = [
  {
    nombre: "Colección 2027",
    ruta: "coleccion2027",
  },
  {
    nombre: "Cooperativa Chaouen",
    ruta: "chaouen",
  },
  {
    nombre: "Afroyeye",
    ruta: "afroyeye",
  },
  {
    nombre: "Serigrafía",
    ruta: "serigrafia",
  },
  {
    nombre: "Más",
    ruta: "mas",
  },
];

export default function Galeria() {
  return (
    <div className="contenedor-pagina">
      {/* Cabecera unificada con Quiénes somos y Proyectos */}
      <section className="tarjeta-presentacion">
        <h1 className="titulo-principal">Galería</h1>
        <p style={{ fontSize: "1.15rem", margin: 0 }}>
          Explora nuestras colecciones, tejidos artesanales y piezas confeccionadas en cada proyecto.
        </p>
      </section>

      {/* Cuadrícula de categorías */}
      <div className="grid-galeria">
        {categorias.map((categoria) => (
          <Link
            key={categoria.ruta}
            href={`/galeria/${categoria.ruta}`}
            className="tarjeta-categoria"
          >
            <span>{categoria.nombre}</span>
            <span>→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
