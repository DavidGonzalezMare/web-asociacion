"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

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
        <div>
          <div style={{ fontWeight: "bold", color: "white" }}>
            Mujeres Benacantil
          </div>
        </div>
      </div>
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
    </nav>
  );
}
