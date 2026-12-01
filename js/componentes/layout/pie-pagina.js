import { ComponenteBase } from '../componente-base.js';
import { css } from '../../estilos/css.js';
import { icono } from '../iconos.js';

/**
 * <pie-pagina>
 * ------------
 * Pie de página con la marca y el año actual (se calcula automáticamente).
 */
class PiePagina extends ComponenteBase {
  static estilos = css`
    .pie {
      border-top: 1px solid var(--color-borde);
      background: var(--color-superficie);
    }

    .pie__contenido {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--espacio-3) var(--espacio-6);
      max-width: var(--ancho-maximo);
      margin-inline: auto;
      padding: var(--espacio-6) var(--espacio-4);
      color: var(--color-texto-suave);
      font-size: var(--texto-sm);
    }

    @media (min-width: 768px) {
      .pie__contenido {
        padding-inline: var(--espacio-6);
      }
    }

    .pie__marca {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--color-texto);
      font-family: var(--fuente-titulos);
      font-weight: 600;
    }

    .pie__marca .icono {
      color: var(--color-acento);
    }
  `;

  plantilla() {
    const anioActual = new Date().getFullYear();

    return `
      <footer class="pie">
        <div class="pie__contenido">
          <p class="pie__marca">${icono('birrete')} Acme School</p>
          <p>© ${anioActual} Acme School · Plataforma de exámenes en línea</p>
          <p>Hecho con HTML, CSS y JavaScript (Web Components)</p>
        </div>
      </footer>`;
  }
}

customElements.define('pie-pagina', PiePagina);
