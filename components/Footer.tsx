export default function Footer() {
  return (
    <footer
      style={{
        marginTop: "2rem",
        padding: "2rem",
        background: "var(--morado-oscuro)",
        color: "white",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        {/* Marca */}
        <div>
          <h3 style={{ fontWeight: "700", marginBottom: "0.25rem" }}>
            Mujeres Benacantil
          </h3>
          <p style={{ fontSize: "0.9rem", color: "#E8D7E4", margin: 0 }}>
            “Por un mundo donde seamos socialmente iguales, humanamente diferentes y totalmente libres”           (Rosa Luxemburgo)
          </p>
        </div>

        {/* Redes */}
        <div style={{ fontSize: "0.95rem" }}>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", textDecoration: "none" }}
          >
            Instagram
          </a>{" "}
          •{" "}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "white", textDecoration: "none" }}
          >
            Facebook
          </a>
        </div>
      </div>

      {/* Línea inferior */}
      <p
        style={{
          textAlign: "center",
          marginTop: "2rem",
          marginBottom: 0,
          fontSize: "0.85rem",
          color: "#E8D7E4",
        }}
      >
        © 2027 Mujeres Benacantil · Hecho con 💜✨
      </p>
    </footer>
  );
}
