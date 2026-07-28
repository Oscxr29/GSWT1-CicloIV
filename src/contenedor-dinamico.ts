// src/contenedor-dinamico.ts
//
// "Contenedor" web: el resultado NO existe todavía, se calcula en el
// momento exacto de la petición según la hora del sistema y el nombre
// que venga en la URL.

import * as http from "http";
import { URL } from "url";

const PUERTO = 3002;

const servidor = http.createServer((req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

  if (url.pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>Contenedor dinámico</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 40px;
              line-height: 1.5;
            }
            .tarjeta {
              max-width: 640px;
              padding: 24px;
              border: 1px solid #d0d7de;
              border-radius: 12px;
              box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
            }
            a {
              color: #0969da;
            }
          </style>
        </head>
        <body>
          <div class="tarjeta">
            <h1>Contenedor dinámico</h1>
            <p>Abre la ruta <a href="/hora-saludo?nombre=Oscar">/hora-saludo?nombre=Oscar</a> para ver el saludo dinámico.</p>
            <p>Este contenido se genera en cada petición.</p>
          </div>
        </body>
      </html>
    `);
    return;
  }

  if (url.pathname === "/hora-saludo") {
    const nombre = url.searchParams.get("nombre") ?? "Oscar";
    const hora = new Date().getHours();

    const saludo =
      hora < 12 ? "Buenos días" : hora < 19 ? "Buenas tardes" : "Buenas noches";

    // Esto SÍ se calcula en cada petición: cambia según la hora y el nombre.
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<h1>${saludo}, ${nombre}</h1>`);
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("No encontrado");
});

servidor.listen(PUERTO, () => {
  console.log(`Contenedor dinámico corriendo en http://localhost:${PUERTO}`);
});
