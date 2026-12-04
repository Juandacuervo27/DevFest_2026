# DevFest Bogotá 2026

Crónica de DevFest Bogotá 2026 narrada en primera persona plural por estudiantes del SENA que asistimos como parte de nuestra ficha. El sitio reúne la agenda de 27 sesiones, recursos, fotografías y recuerdos del campus.

## Requisitos

- Node.js 20.19 o posterior (o 22.12 o posterior)
- npm

## Inicio rápido

```bash
npm ci
npm run dev
```

Abre en el navegador la dirección que muestra Vite (normalmente `http://localhost:5173/`).
No abras `index.html` directamente ni uses Live Server: React y JSX necesitan que Vite
procese el punto de entrada de la aplicación.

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
    ├── galeria/        # Fotografías del evento y de la universidad
    └── ponentes/       # Fotografías de los ponentes
src/
├── Aplicacion.jsx      # Ensambla la navegación y las páginas
├── principal.jsx       # Punto de entrada de React
├── componentes/
│   ├── comunes/        # Fotos, iconos y modal de conferencia
│   └── estructura/     # Navegación y pie de página
├── datos/              # Información del evento, charlas y ponentes
├── estilos/
│   └── global.css      # Estilos globales
└── paginas/            # Una página por cada pestaña
    ├── Conferencias.jsx
    ├── Galeria.jsx
    ├── Resumen.jsx
    └── SedeCampus.jsx
```

## Fotografías

Las rutas de las imágenes se configuran en los archivos de `src/datos/`. Añade los archivos en las carpetas indicadas dentro de `public/images/`; si una imagen todavía no existe, el sitio muestra un marcador visual.

## Producción

```bash
npm run build
npm run preview
```
