export default function Contacto() {
  return (
    <div className="contenedor-pagina">
      <section className="tarjeta-presentacion">
        <h1 className="titulo-principal">Contacto</h1>

        <img
          src="/images/logo2.jpg"
          alt="Tarjeta"
          className="imagen-proyecto"
        />


        <p style={{ fontSize: "1.15rem", marginBottom: "0.75rem" }}>
          Puedes escribirnos a:
        </p>

        <p style={{ fontSize: "1.25rem", marginBottom: "1.5rem" }}>
          <a
            href="mailto:contacto@asociacion.org"
            style={{
              color: "var(--morado-principal)",
              fontWeight: "700",
              textDecoration: "underline",
            }}
          >
            contacto_pendiente@asociacion.org
          </a>
        </p>

        <p style={{ fontSize: "1.1rem", margin: 0 }}>
          O seguirnos en redes sociales.
        </p>
      </section>
    </div>
  );
}
