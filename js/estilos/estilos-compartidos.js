import { css } from './css.js';

/**
 * ESTILOS COMPARTIDOS POR TODOS LOS WEB COMPONENTS
 * ------------------------------------------------
 * El Shadow DOM aísla al componente de los estilos globales del documento,
 * así que aquí se define el "sistema de diseño" reutilizable: botones,
 * formularios, tarjetas, tablas, insignias, alertas y animaciones.
 *
 * Los colores, tamaños y sombras salen de las variables de css/variables.css,
 * que sí atraviesan el Shadow DOM (por eso el modo oscuro funciona en todo).
 */
export const estilosCompartidos = css`
  /* ---------- Reset dentro del componente ---------- */
  :host {
    display: block;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  [hidden] {
    display: none !important;
  }

  h1,
  h2,
  h3,
  h4 {
    margin: 0;
    font-family: var(--fuente-titulos);
    line-height: 1.25;
    color: var(--color-texto);
    text-wrap: balance;
  }

  h1 {
    font-size: var(--texto-3xl);
    font-weight: 700;
    letter-spacing: -0.015em;
  }

  h2 {
    font-size: var(--texto-2xl);
    font-weight: 600;
    letter-spacing: -0.01em;
  }

  h3 {
    font-size: var(--texto-lg);
    font-weight: 600;
  }

  p {
    margin: 0;
  }

  ul,
  ol {
    margin: 0;
    padding: 0;
  }

  a {
    color: var(--color-enlace);
    text-underline-offset: 3px;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  button,
  input,
  select,
  textarea {
    font: inherit;
    color: inherit;
  }

  :focus-visible {
    outline: 3px solid var(--color-foco);
    outline-offset: 2px;
  }

  /* ---------- Íconos SVG ---------- */
  .icono {
    width: 1.25em;
    height: 1.25em;
    flex-shrink: 0;
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  /* ---------- Botones ---------- */
  .boton {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--espacio-2);
    min-height: 2.75rem;
    padding: 0.625rem 1.125rem;
    border: 1px solid transparent;
    border-radius: var(--radio-md);
    background: transparent;
    font-size: var(--texto-sm);
    font-weight: 600;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--duracion-rapida) var(--curva-suave),
      border-color var(--duracion-rapida) var(--curva-suave),
      color var(--duracion-rapida) var(--curva-suave),
      box-shadow var(--duracion-rapida) var(--curva-suave),
      transform var(--duracion-rapida) var(--curva-suave);
  }

  .boton:active:not(:disabled) {
    transform: translateY(1px) scale(0.98);
  }

  .boton:disabled,
  .boton[aria-disabled='true'] {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .boton--primario {
    background: var(--color-primario);
    color: var(--color-sobre-primario);
    box-shadow: var(--sombra-sm);
  }

  .boton--primario:hover:not(:disabled) {
    background: var(--color-primario-hover);
    box-shadow: var(--sombra-md);
  }

  .boton--acento {
    background: var(--color-acento);
    color: var(--color-sobre-acento);
    box-shadow: var(--sombra-sm);
  }

  .boton--acento:hover:not(:disabled) {
    background: var(--color-acento-hover);
    box-shadow: var(--sombra-md);
  }

  .boton--secundario {
    background: var(--color-superficie);
    color: var(--color-texto);
    border-color: var(--color-borde-fuerte);
  }

  .boton--secundario:hover:not(:disabled) {
    background: var(--color-superficie-3);
    border-color: var(--color-texto-tenue);
  }

  .boton--fantasma {
    color: var(--color-texto-suave);
  }

  .boton--fantasma:hover:not(:disabled) {
    background: var(--color-superficie-3);
    color: var(--color-texto);
  }

  .boton--peligro {
    background: var(--color-peligro);
    color: #ffffff;
  }

  .boton--peligro:hover:not(:disabled) {
    background: var(--color-peligro-hover);
  }

  /* Botón translúcido para fondos de color (ej. el banner principal) */
  .boton--claro {
    background: rgba(255, 255, 255, 0.12);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.4);
  }

  .boton--claro:hover:not(:disabled) {
    background: rgba(255, 255, 255, 0.22);
  }

  .boton--pequeno {
    min-height: 2.25rem;
    padding: 0.4rem 0.75rem;
    font-size: var(--texto-xs);
  }

  .boton--grande {
    min-height: 3.25rem;
    padding: 0.85rem 1.5rem;
    font-size: var(--texto-base);
  }

  .boton--bloque {
    width: 100%;
  }

  .boton--icono {
    width: 2.5rem;
    height: 2.5rem;
    min-height: 0;
    padding: 0;
  }

  /* Estado "cargando": muestra un spinner antes del texto */
  .boton[aria-busy='true'] {
    pointer-events: none;
  }

  .boton[aria-busy='true']::before {
    content: '';
    width: 1em;
    height: 1em;
    border: 2px solid currentColor;
    border-right-color: transparent;
    border-radius: 50%;
    animation: girar 0.7s linear infinite;
  }

  /* ---------- Formularios ---------- */
  .formulario {
    display: grid;
    gap: var(--espacio-4);
  }

  .campo {
    display: grid;
    gap: 0.375rem;
    min-width: 0;
  }

  .campo > label,
  .etiqueta {
    font-size: var(--texto-sm);
    font-weight: 600;
    color: var(--color-texto);
  }

  .requerido {
    color: var(--color-error);
  }

  .control {
    width: 100%;
    min-height: 2.75rem;
    padding: 0.625rem 0.875rem;
    border: 1px solid var(--color-borde-fuerte);
    border-radius: var(--radio-md);
    background: var(--color-superficie);
    color: var(--color-texto);
    transition:
      border-color var(--duracion-rapida) var(--curva-suave),
      box-shadow var(--duracion-rapida) var(--curva-suave);
  }

  .control::placeholder {
    color: var(--color-texto-tenue);
  }

  .control:hover:not(:disabled) {
    border-color: var(--color-texto-tenue);
  }

  .control:focus {
    outline: 2px solid transparent;
    border-color: var(--color-primario);
    box-shadow: var(--sombra-foco);
  }

  .control:disabled {
    opacity: 0.65;
    cursor: not-allowed;
    background: var(--color-superficie-3);
  }

  .control[aria-invalid='true'] {
    border-color: var(--color-error);
  }

  .control[aria-invalid='true']:focus {
    box-shadow: 0 0 0 3px var(--color-error-suave);
  }

  textarea.control {
    min-height: 6rem;
    resize: vertical;
    line-height: 1.5;
  }

  select.control {
    appearance: none;
    padding-right: 2.5rem;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    background-size: 1.1rem;
    cursor: pointer;
  }

  input[type='radio'],
  input[type='checkbox'] {
    width: 1.15rem;
    height: 1.15rem;
    accent-color: var(--color-primario);
    cursor: pointer;
  }

  .ayuda {
    font-size: var(--texto-xs);
    color: var(--color-texto-tenue);
  }

  .mensaje-error {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    font-size: var(--texto-xs);
    font-weight: 500;
    color: var(--color-error);
    animation: aparecer var(--duracion-media) var(--curva-suave);
  }

  .mensaje-error:empty {
    display: none;
  }

  /* Control con ícono a la izquierda y/o botón a la derecha */
  .grupo-control {
    position: relative;
  }

  .grupo-control > .icono {
    position: absolute;
    top: 50%;
    left: 0.85rem;
    transform: translateY(-50%);
    color: var(--color-texto-tenue);
    pointer-events: none;
  }

  .grupo-control > .icono ~ .control {
    padding-left: 2.6rem;
  }

  .grupo-control > .control--con-boton {
    padding-right: 3rem;
  }

  .grupo-control > .boton-interno {
    position: absolute;
    top: 50%;
    right: 0.3rem;
    transform: translateY(-50%);
  }

  .fila-campos {
    display: grid;
    gap: var(--espacio-4);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  }

  .acciones-formulario {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--espacio-3);
    padding-top: var(--espacio-2);
  }

  /* ---------- Tarjetas ---------- */
  .tarjeta {
    background: var(--color-superficie);
    border: 1px solid var(--color-borde);
    border-radius: var(--radio-lg);
    box-shadow: var(--sombra-sm);
  }

  .tarjeta__encabezado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--espacio-3);
    padding: var(--espacio-5) var(--espacio-6);
    border-bottom: 1px solid var(--color-borde);
  }

  .tarjeta__cuerpo {
    padding: var(--espacio-6);
  }

  .tarjeta__pie {
    padding: var(--espacio-4) var(--espacio-6);
    border-top: 1px solid var(--color-borde);
    border-radius: 0 0 var(--radio-lg) var(--radio-lg);
    background: var(--color-superficie-2);
  }

  /* ---------- Encabezado de página ---------- */
  .encabezado-pagina {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--espacio-4);
    margin-bottom: var(--espacio-6);
  }

  .encabezado-pagina p {
    margin-top: var(--espacio-1);
    color: var(--color-texto-suave);
  }

  /* ---------- Tablas ----------
     En contenedores angostos (móvil) cada fila se muestra como tarjeta.
     Cada <td> debe tener data-etiqueta="Nombre de la columna". */
  .tabla-contenedor {
    width: 100%;
    overflow-x: auto;
    container-type: inline-size;
  }

  .tabla {
    width: 100%;
    border-collapse: collapse;
    font-size: var(--texto-sm);
  }

  .tabla th {
    padding: 0.75rem 1rem;
    border-bottom: 1px solid var(--color-borde);
    background: var(--color-superficie-2);
    color: var(--color-texto-suave);
    font-size: var(--texto-xs);
    font-weight: 600;
    letter-spacing: 0.05em;
    text-align: left;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .tabla td {
    padding: 0.875rem 1rem;
    border-bottom: 1px solid var(--color-borde);
    vertical-align: middle;
  }

  .tabla tbody tr {
    transition: background-color var(--duracion-rapida) var(--curva-suave);
  }

  .tabla tbody tr:hover {
    background: var(--color-superficie-2);
  }

  .tabla tbody tr:last-child td {
    border-bottom: none;
  }

  .celda-acciones {
    display: flex;
    justify-content: flex-end;
    gap: var(--espacio-2);
  }

  @container (max-width: 640px) {
    .tabla--responsiva thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip: rect(0 0 0 0);
    }

    .tabla--responsiva tr {
      display: block;
      padding: var(--espacio-3) var(--espacio-4);
      border-bottom: 1px solid var(--color-borde);
    }

    .tabla--responsiva tbody tr:last-child {
      border-bottom: none;
    }

    .tabla--responsiva td {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--espacio-4);
      padding: 0.35rem 0;
      border: none;
      text-align: right;
    }

    .tabla--responsiva td::before {
      content: attr(data-etiqueta);
      color: var(--color-texto-suave);
      font-weight: 600;
      text-align: left;
    }

    .tabla--responsiva td.celda-acciones {
      justify-content: flex-end;
      padding-top: var(--espacio-3);
    }

    .tabla--responsiva td.celda-acciones::before {
      content: none;
    }
  }

  /* ---------- Insignias ---------- */
  .insignia {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    padding: 0.2rem 0.6rem;
    border-radius: var(--radio-completo);
    background: var(--color-superficie-3);
    color: var(--color-texto-suave);
    font-size: var(--texto-xs);
    font-weight: 600;
    line-height: 1.4;
    white-space: nowrap;
  }

  .insignia .icono {
    width: 1em;
    height: 1em;
  }

  .insignia--primario {
    background: var(--color-primario-suave);
    color: var(--color-enlace);
  }

  .insignia--acento {
    background: var(--color-acento-suave);
    color: var(--color-advertencia);
  }

  .insignia--exito {
    background: var(--color-exito-suave);
    color: var(--color-exito);
  }

  .insignia--error {
    background: var(--color-error-suave);
    color: var(--color-error);
  }

  /* ---------- Alertas ---------- */
  .alerta {
    display: flex;
    align-items: flex-start;
    gap: var(--espacio-3);
    padding: 0.875rem 1rem;
    border: 1px solid transparent;
    border-radius: var(--radio-md);
    font-size: var(--texto-sm);
  }

  .alerta--info {
    background: var(--color-info-suave);
    color: var(--color-info);
  }

  .alerta--exito {
    background: var(--color-exito-suave);
    color: var(--color-exito);
  }

  .alerta--advertencia {
    background: var(--color-advertencia-suave);
    color: var(--color-advertencia);
  }

  .alerta--error {
    background: var(--color-error-suave);
    color: var(--color-error);
  }

  /* ---------- Estado vacío ---------- */
  .estado-vacio {
    display: grid;
    justify-items: center;
    gap: var(--espacio-3);
    padding: var(--espacio-12) var(--espacio-6);
    color: var(--color-texto-suave);
    text-align: center;
  }

  .estado-vacio > .icono {
    width: 3rem;
    height: 3rem;
    color: var(--color-texto-tenue);
    stroke-width: 1.5;
  }

  .estado-vacio h3 {
    font-size: var(--texto-lg);
  }

  .estado-vacio p {
    max-width: 28rem;
  }

  /* ---------- Cargador ---------- */
  .cargador {
    width: 2rem;
    height: 2rem;
    border: 3px solid var(--color-borde);
    border-top-color: var(--color-primario);
    border-radius: 50%;
    animation: girar 0.8s linear infinite;
  }

  /* ---------- Utilidades ---------- */
  .solo-lectores {
    position: absolute !important;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .texto-suave {
    color: var(--color-texto-suave);
  }

  .texto-tenue {
    color: var(--color-texto-tenue);
  }

  .animar-aparecer {
    animation: aparecer var(--duracion-lenta) var(--curva-suave) both;
  }

  /* ---------- Animaciones reutilizables ---------- */
  @keyframes aparecer {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes aparecer-escala {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  @keyframes girar {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes pulso {
    0%,
    100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.06);
    }
  }

  @keyframes sacudir {
    10%,
    90% {
      transform: translateX(-1px);
    }
    20%,
    80% {
      transform: translateX(2px);
    }
    30%,
    50%,
    70% {
      transform: translateX(-4px);
    }
    40%,
    60% {
      transform: translateX(4px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
