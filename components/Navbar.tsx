"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const ENLACES = [
  { href: "/", label: "Quiénes somos" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/galeria", label: "Galería" },
  { href: "/contacto", label: "Contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const getStyle = (path: string) => ({
    color: pathname === path ? "#E8D7E4" : "white",
    fontWeight: pathname === path ? "700" : "500",
    borderBottom:
      pathname === path ? "2px solid #E8D7E4" : "2px solid transparent",
  });

  return (
    <nav
      style={{
        padding: "1rem 2rem",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        background: "var(--morado-principal)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "3rem",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            textDecoration: "none",
          }}
        >
          <img
            src="/images/logo2.jpg"
            alt="Mujeres Benacantil"
            style={{ height: "50px", borderRadius: "6px" }}
          />
          <span style={{ fontWeight: "bold", color: "white" }}>
            Mujeres Benacantil
          </span>
        </Link>

        <button
          className="menu-hamburguesa"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "2rem",
            cursor: "pointer",
            marginLeft: "0.5rem",
          }}
        >
          {menuAbierto ? "✕" : "☰"}
        </button>
      </div>

      {/* Menú escritorio */}
      <div className="menu-desktop">
        {ENLACES.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nav-link"
            style={getStyle(item.href)}
          >
            {item.label}
          </Link>
        ))}
      </div>

      {/* Menú móvil */}
      {menuAbierto && (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "0.5rem",
            textAlign: "center",
          }}
        >
          {ENLACES.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav-link"
              style={getStyle(item.href)}
              onClick={() => setMenuAbierto(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

