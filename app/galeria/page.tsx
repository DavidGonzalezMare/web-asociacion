import Link from "next/link";

const categorias = [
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
    <div
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1
        style={{
          color: "#8A4F70",
          marginBottom: "2rem",
        }}
      >
        Galería
      </h1>

      <div
        style={{
          display: "grid",
          gap: "1.5rem",
        }}
      >
        {categorias.map((categoria) => (
          <Link
            key={categoria.ruta}
            href={`/galeria/${categoria.ruta}`}
            style={{
              background: "#F8F0F5",
              padding: "2rem",
              borderRadius: "16px",
              textDecoration: "none",
              color: "#8A4F70",
              fontSize: "1.3rem",
              fontWeight: "600",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            {categoria.nombre}
          </Link>
        ))}
      </div>
    </div>
  );
}