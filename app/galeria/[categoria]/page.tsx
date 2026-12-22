"use client";

import { use, useState } from "react";

const galerias = {
  coleccion2027: {
    titulo: "Colección 2027",
    imagenes: ["f01.jpg", "f02.jpg", "f03.jpg", "f04.jpg", "f05.jpg", "f06.jpg", "f07.jpg", "f08.jpg", "f09.jpg", "f10.jpg", "f11.jpg", "f12.jpg", "f13.jpg", "f14.jpg", "f15.jpg", "f16.jpg", "f17.jpg", "f18.jpg"],
  },

  chaouen: {
    titulo: "Cooperativa Chaouen",
    imagenes: [
      "f01.jpg",
      "f02.jpg",
      "f03.jpg",
      "f04.jpg",
      "f05.jpg",
      "f06.jpg",
      "f07.jpg",
      "f08.jpg",
      "f09.jpg",
      "f10.jpg",
    ],
  },

  afroyeye: {
    titulo: "Afroyeye",
    imagenes: ["f02.jpg", "f03.jpg", "f04.jpg", "f05.jpg", "f06.jpg", "f07.jpg", "f08.jpg", "f09.jpg", "f10.jpg"],
  },

  serigrafia: {
    titulo: "Serigrafía",
    imagenes: ["f01.jpg", "f02.jpg", "f03.jpg", "f04.jpg"],
  },

  mas: {
    titulo: "Más",
    imagenes: ["f01.jpg", "f02.jpg", "f03.jpg", "f04.jpg", "f05.jpg", "f06.jpg"],
  },
};

export default function GaleriaCategoria({
  params,
}: {
  params: Promise<{ categoria: string }>;
}) {
  const { categoria } = use(params);

  const [imagenSeleccionada, setImagenSeleccionada] =
    useState<string | null>(null);

  const galeria =
    galerias[categoria as keyof typeof galerias];

  if (!galeria) {
    return <h1>Galería no encontrada</h1>;
  }

  return (
    <div>
      <h1
        style={{
          color: "#8A4F70",
          marginBottom: "2rem",
        }}
      >
        {galeria.titulo}
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "1rem",
        }}
      >
        {galeria.imagenes.map((img) => (
          <img
            key={img}
            src={`/galeria/${categoria}/${img}`}
            alt=""
            onClick={() => setImagenSeleccionada(img)}
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: "12px",
              cursor: "pointer",
            }}
          />
        ))}
      </div>

      {imagenSeleccionada && (
        <div
          onClick={() => setImagenSeleccionada(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(0,0,0,0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={`/galeria/${categoria}/${imagenSeleccionada}`}
            alt=""
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
            }}
          />
        </div>
      )}
    </div>
  );
}
