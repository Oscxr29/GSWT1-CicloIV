# Servidor Estático vs. Contenedor Dinámico

Actividad evaluada — Clase 3, Gestión de Servidores Web (GSW), UNIVO.

## Objetivo

Distinguir en código real la diferencia entre:

- Un **servidor web** (entrega contenido que ya existe en disco, tal cual, sin calcular nada).
- Un **contenedor web** (ejecuta lógica y produce un resultado nuevo en cada petición).

## Estructura del proyecto

```
src/
├── servidor-estatico.ts   # Versión A: servidor puro
├── contenedor-dinamico.ts # Versión B: contenedor
├── saludo.html            # Archivo fijo que entrega el servidor estático
├── package.json
├── tsconfig.json
└── README.md
```

## Cómo correrlo

Primero abre una terminal en la carpeta `src/`.

Instalar dependencias:

```bash
npm install
```

Correr ambas versiones a la vez (puertos distintos, no chocan):

```bash
npm run estatico   # http://localhost:3001
npm run dinamico    # http://localhost:3002/hora-saludo?nombre=Ana
```

### Probar el estático

`http://localhost:3001` — recárgalo varias veces: la respuesta es **siempre igual**.

### Probar el dinámico

`http://localhost:3002` — muestra una página inicial con el enlace de prueba.

`http://localhost:3002/hora-saludo?nombre=Oscar` — cambia el nombre en la URL o pruébalo
en distintas horas del día: la respuesta **cambia**, porque se calcula en el momento.

## Ejercicio de clasificación

Regla práctica: *¿el resultado es igual para todos, sin importar quién pregunta?
Si sí, es estático. Si depende de la persona, la hora o un dato guardado, es dinámico.*

| # | Situación | Clasificación | Por qué |
|---|-----------|---------------|---------|
| 1 | Descargar el logo de una empresa | **Estático** | El archivo de imagen ya existe en el servidor; se entrega igual a cualquiera. |
| 2 | Ver el saldo de tu cuenta bancaria en línea | **Dinámico** | El resultado depende de quién inició sesión; se consulta y calcula en el momento. |
| 3 | Abrir un PDF de un syllabus | **Estático** | Es un archivo fijo guardado de antemano; no cambia según quién lo abra. |
| 4 | Ver tu feed personalizado de redes sociales | **Dinámico** | Se genera según el usuario, sus contactos y la hora de la consulta. |
| 5 | Cargar el ícono de favoritos (favicon) de un sitio | **Estático** | Es un archivo de imagen fijo en disco, igual para todos los visitantes. |

## Autor

Oscxr29 — UNIVO, Gestión de Servidores Web, Sección A.
