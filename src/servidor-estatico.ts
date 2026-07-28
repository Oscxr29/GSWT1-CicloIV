// src/servidor-estatico.ts
//
// "Servidor" puro: solo entrega un archivo que YA EXISTE en disco.
// No calcula nada, no le importa quién pregunta ni a qué hora:
// la respuesta es siempre idéntica.

import * as http from "http";
import * as fs from "fs";
import * as path from "path";

const PUERTO = 3001;

const servidor = http.createServer((req, res) => {
  const archivo = path.join(__dirname, "saludo.html");

  fs.readFile(archivo, (error, contenido) => {
    if (error) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Archivo no encontrado");
      return;
    }

    // No se calcula nada: se lee el archivo y se entrega tal cual.
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(contenido);
  });
});

servidor.listen(PUERTO, () => {
  console.log(`Servidor estático corriendo en http://localhost:${PUERTO}`);
});
