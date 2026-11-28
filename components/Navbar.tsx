"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const getStyle = (path: string) => ({
    color: pathname === path ? "#E8D7E4" : "white",
    textDecoration: "none",
    fontWeight: pathname === path ? "700" : "500",
    cursor: "pointer",
    transition: "all 0.2s ease",

    borderBottom:
      pathname === path ? "2px solid #E8D7E4" : "2px solid transparent",
    paddingBottom: "4px",
  });

  return (
    <nav
      style={{
        padding: "1rem 2rem",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "#8A4F70",
        display: "flex",
        gap: "3rem",
        // justifyContent: "space-between",
        justifyContent: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <img
          src="/logo.jpg"
          alt="Mujeres Benacantil"
          style={{ height: "50px" }}
        />

        <button
          className="menu-hamburguesa"
          onClick={() => setMenuAbierto(!menuAbierto)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "2rem",
            cursor: "pointer",
          }}
        >
          {menuAbierto ? "✕" : "☰"}
        </button>

        <div>
          <div style={{ fontWeight: "bold", color: "white" }}>
            Mujeres Benacantil
          </div>
        </div>
      </div>
      <div className="menu-desktop">
        <Link
          href="/"
          style={getStyle("/")}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Home
        </Link>

        <Link
          href="/quienes-somos"
          style={getStyle("/quienes-somos")}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Quiénes somos
        </Link>

        <Link
          href="/proyectos"
          style={getStyle("/proyectos")}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Proyectos
        </Link>

        <Link
          href="/galeria"
          style={getStyle("/galeria")}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Galería
        </Link>

        <Link
          href="/contacto"
          style={getStyle("/contacto")}
          onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
          onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
        >
          Contacto
        </Link>
      </div>

      {menuAbierto && (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "1rem",
            textAlign: "center",
          }}
        >
          <Link href="/" style={getStyle("/")} onClick={() => setMenuAbierto(false)}>
            Inicio
          
          </Link>

          <Link href="/quienes-somos" style={getStyle("/quienes-somos")} onClick={() => setMenuAbierto(false)}>
            Quiénes somos
          </Link>

          <Link href="/proyectos" style={getStyle("/proyectos")} onClick={() => setMenuAbierto(false)}>
            Proyectos
          </Link>

          <Link href="/galeria" style={getStyle("/galeria")} onClick={() => setMenuAbierto(false)}>
            Galería
          </Link>

          <Link href="/contacto" style={getStyle("/contacto")} onClick={() => setMenuAbierto(false)}>
            Contacto
          </Link>
        </div>
      )}
    </nav>
  );
}
