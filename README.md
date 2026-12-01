<p align="center">
  <img src="assets/img/logo.svg" alt="Logo de Acme School" width="96">
</p>

<h1 align="center">Plataforma de exámenes · Acme School</h1>

<p align="center">
  Aplicación web para que los estudiantes de <strong>Acme School</strong> presenten exámenes en línea
  y para que el personal administrativo y docente gestione usuarios, exámenes, preguntas y resultados.
</p>

---

> **Estado:** proyecto en construcción. El avance se registra en la sección [Avance del proyecto](#avance-del-proyecto).

## Descripción

La plataforma está construida con **HTML, CSS y JavaScript puro** (módulos ES + **Web Components**) y guarda la información en **localStorage** usando estructuras **JSON**. No usa frameworks ni dependencias externas.

## Módulos

| Módulo | Acceso | Descripción |
|---|---|---|
| Login | Público | Inicio de sesión con correo y contraseña. Es la puerta de entrada a los módulos privados. |
| Gestión de usuarios | Privado | Crear, actualizar y eliminar usuarios (administrativos y docentes). |
| Gestión de exámenes | Privado | Crear, actualizar y eliminar exámenes con sus preguntas y respuestas. |
| Resolución de exámenes | Público | Lista de exámenes disponibles, identificación del estudiante, reloj en tiempo real y resultado final. |
| Panel de resultados | Privado | Consulta de los intentos realizados por los estudiantes. |

## Tecnologías

- **HTML5** semántico y accesible.
- **CSS3**: variables (tokens de diseño), Grid, Flexbox, container queries, animaciones y tema claro/oscuro.
- **JavaScript (ES2022)**: módulos ES, clases, `async/await`.
- **Web Components**: Custom Elements + Shadow DOM + hojas de estilo construibles (`adoptedStyleSheets`).
- **localStorage** con estructuras JSON para la persistencia.

## Cómo ejecutar el proyecto

La aplicación usa módulos ES, por lo que debe abrirse desde un servidor local (no funciona con doble clic sobre `index.html`).

**Opción 1 – Live Server (recomendada)**

1. Abrir la carpeta del proyecto en **Visual Studio Code**.
2. Instalar la extensión **Live Server**.
3. Clic derecho sobre `index.html` → **Open with Live Server**.

**Opción 2 – Node.js**

```bash
npx serve .
```

y abrir en el navegador la dirección que aparece en la terminal.

## Estructura del proyecto

```
├── index.html                  # Documento principal
├── assets/
│   └── img/logo.svg            # Logo y favicon
├── css/
│   ├── variables.css           # Tokens de diseño (colores, tipografía, espacios) y tema oscuro
│   └── base.css                # Reset y estilos globales del documento
└── js/
    ├── main.js                 # Punto de entrada: registra los componentes
    ├── estilos/
    │   ├── css.js              # Utilidad para crear hojas de estilo construibles
    │   └── estilos-compartidos.js  # Sistema de diseño para los Web Components
    ├── servicios/
    │   └── servicio-tema.js    # Tema claro / oscuro
    └── componentes/
        ├── componente-base.js  # Clase padre de todos los Web Components
        ├── iconos.js           # Íconos SVG
        ├── layout/             # <barra-navegacion>, <pie-pagina>
        └── paginas/            # <pagina-inicio>
```

## Identidad visual

| Rol | Color |
|---|---|
| Primario · azul académico | `#1E40AF` |
| Acento · ámbar | `#F59E0B` |
| Éxito | `#15803D` |
| Error | `#B91C1C` |
| Fondo | `#F4F6FB` |

- **Tipografías:** Poppins (títulos) e Inter (textos).
- **Tema oscuro:** respeta la preferencia del sistema y se puede cambiar desde la barra de navegación; la elección se recuerda.
- **Accesibilidad:** contraste AA, foco visible, enlace para saltar al contenido, etiquetas ARIA y respeto por `prefers-reduced-motion`.

## Avance del proyecto

- [x] Parte 1 – Estructura base, identidad visual y layout con Web Components
- [ ] Parte 2 – Capa de datos (localStorage), utilidades y datos iniciales
- [ ] Parte 3 – Enrutador SPA y componentes de interfaz (notificaciones, diálogos, 404)
- [ ] Parte 4 – Inicio de sesión, sesión y protección de rutas
- [ ] Parte 5 – Gestión de usuarios
- [ ] Parte 6 – Gestión de exámenes
- [ ] Parte 7 – Preguntas y respuestas
- [ ] Parte 8 – Catálogo público, identificación del estudiante y vista del examen
- [ ] Parte 9 – Reloj en tiempo real y resultado del examen
- [ ] Parte 10 – Revisión de respuestas, panel de resultados y documentación final

## Créditos

- Íconos basados en [Feather Icons](https://feathericons.com) (licencia MIT).
- Tipografías [Poppins](https://fonts.google.com/specimen/Poppins) e [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts, licencia OFL).
