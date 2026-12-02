# DevFest Sabana 2026

Sitio informativo de DevFest Sabana 2026, creado con React y Vite. Presenta el programa, los ponentes, la galería y la información del campus.

## Requisitos

- Node.js 20.19 o posterior (o 22.12 o posterior)
- npm

## Inicio rápido

```bash
npm ci
npm run dev
```

Vite muestra en la terminal la dirección local para abrir el sitio.

## Comandos

| Comando | Uso |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Sirve localmente la versión generada. |

## Estructura del proyecto

```text
public/
└── images/
    ├── conferencias/   # Fotografías de las conferencias
    ├── galeria/        # Fotografías generales del evento
    └── ponentes/       # Fotografías de los ponentes
src/
├── App.jsx             # Ensambla las secciones de la página
├── main.jsx            # Punto de entrada de React
├── components/
│   ├── common/         # Elementos reutilizables
│   ├── layout/         # Navegación y pie de página
│   └── sections/       # Secciones principales del sitio
├── data/               # Información del evento, charlas y ponentes
└── styles/
    └── global.css      # Estilos globales y de la página
```

## Fotografías

Las rutas de las imágenes se configuran en `src/data/conferences.js`, `src/data/gallery.js` y `src/data/speakers.js`. Añade los archivos en las carpetas indicadas dentro de `public/images/`; si una imagen todavía no existe, el sitio muestra un marcador visual.

## Producción

```bash
npm run build
npm run preview
```
