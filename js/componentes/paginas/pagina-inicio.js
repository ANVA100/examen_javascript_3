import { ComponenteBase } from '../componente-base.js';
import { css } from '../../estilos/css.js';
import { icono } from '../iconos.js';

/** Ilustración decorativa del banner: hoja de examen + cronómetro. */
const ILUSTRACION = `
  <svg viewBox="0 0 360 280" aria-hidden="true" focusable="false">
    <circle cx="190" cy="140" r="122" fill="#ffffff" fill-opacity="0.07"/>
    <circle cx="190" cy="140" r="86" fill="#ffffff" fill-opacity="0.06"/>

    <g transform="rotate(-5 175 140)">
      <rect x="98" y="40" width="170" height="214" rx="18" fill="#0f172a" fill-opacity="0.22"/>
      <rect x="88" y="30" width="170" height="214" rx="18" fill="#ffffff"/>
      <rect x="112" y="56" width="92" height="12" rx="6" fill="#1e40af"/>
      <rect x="112" y="76" width="60" height="8" rx="4" fill="#cbd5e1"/>

      <circle cx="120" cy="114" r="9" fill="#16a34a"/>
      <path d="m115.5 114 3 3 6-6" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="138" y="110" width="96" height="8" rx="4" fill="#e2e8f0"/>

      <circle cx="120" cy="148" r="9" fill="none" stroke="#2563eb" stroke-width="2.5"/>
      <circle cx="120" cy="148" r="4" fill="#2563eb"/>
      <rect x="138" y="144" width="80" height="8" rx="4" fill="#e2e8f0"/>

      <circle cx="120" cy="182" r="9" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
      <rect x="138" y="178" width="70" height="8" rx="4" fill="#e2e8f0"/>

      <rect x="112" y="210" width="72" height="20" rx="10" fill="#f59e0b"/>
    </g>

    <g>
      <rect x="263" y="146" width="14" height="12" rx="3" fill="#f59e0b"/>
      <circle cx="270" cy="202" r="44" fill="#f59e0b"/>
      <circle cx="270" cy="202" r="35" fill="#ffffff"/>
      <path class="manecilla" d="M270 202v-22" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>
      <path d="m270 202 12 7" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>
      <circle cx="270" cy="202" r="4.5" fill="#1e3a8a"/>
    </g>

    <circle cx="70" cy="70" r="5" fill="#fbbf24"/>
    <circle cx="322" cy="96" r="4" fill="#ffffff" fill-opacity="0.6"/>
    <circle cx="58" cy="214" r="3" fill="#ffffff" fill-opacity="0.5"/>
    <path d="m322 34 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#fbbf24"/>
  </svg>`;

/** Pasos que explican al estudiante cómo presentar un examen. */
const PASOS = [
  {
    icono: 'libro',
    titulo: 'Elige un examen',
    texto: 'Revisa el tiempo disponible y el porcentaje necesario para aprobar.',
  },
  {
    icono: 'usuario',
    titulo: 'Identifícate',
    texto: 'Ingresa tu número de identificación y tu nombre completo.',
  },
  {
    icono: 'reloj',
    titulo: 'Responde a tiempo',
    texto: 'El reloj inicia al comenzar. Al terminar verás tu resultado.',
  },
];

/**
 * <pagina-inicio>
 * ---------------
 * Página pública principal: banner de bienvenida, pasos para presentar un
 * examen y la sección donde se listarán los exámenes disponibles.
 */
class PaginaInicio extends ComponenteBase {
  static estilos = css`
    /* ---------- Banner principal ---------- */
    .hero {
      position: relative;
      display: grid;
      align-items: center;
      gap: var(--espacio-8);
      padding: clamp(1.75rem, 1rem + 3vw, 3.5rem);
      overflow: hidden;
      isolation: isolate;
      border-radius: var(--radio-xl);
      background: var(--degradado-marca);
      box-shadow: var(--sombra-lg);
      color: #ffffff;
    }

    /* Luces decorativas de fondo */
    .hero::before,
    .hero::after {
      content: '';
      position: absolute;
      z-index: -1;
      border-radius: 50%;
    }

    .hero::before {
      top: -12rem;
      right: -8rem;
      width: 26rem;
      height: 26rem;
      background: radial-gradient(circle, rgba(245, 158, 11, 0.35), transparent 65%);
    }

    .hero::after {
      bottom: -12rem;
      left: -6rem;
      width: 22rem;
      height: 22rem;
      background: radial-gradient(circle, rgba(96, 165, 250, 0.35), transparent 65%);
    }

    @media (min-width: 900px) {
      .hero {
        grid-template-columns: 1.45fr 1fr;
      }
    }

    .hero__etiqueta {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.35rem 0.85rem;
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: var(--radio-completo);
      background: rgba(255, 255, 255, 0.12);
      font-size: var(--texto-xs);
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .hero h1 {
      margin-block: var(--espacio-4) var(--espacio-3);
      color: #ffffff;
      font-size: var(--texto-4xl);
    }

    .hero h1 span {
      color: var(--ambar-300);
    }

    .hero p {
      max-width: 36rem;
      color: rgba(255, 255, 255, 0.88);
      font-size: var(--texto-lg);
    }

    .hero__acciones {
      display: flex;
      flex-wrap: wrap;
      gap: var(--espacio-3);
      margin-top: var(--espacio-6);
    }

    /* En móvil los botones ocupan todo el ancho (más fáciles de tocar) */
    @media (max-width: 520px) {
      .hero__acciones .boton {
        width: 100%;
      }
    }

    .hero__ilustracion {
      display: none;
    }

    @media (min-width: 900px) {
      .hero__ilustracion {
        display: block;
        animation: flotar 6s ease-in-out infinite;
      }
    }

    .manecilla {
      transform-origin: 270px 202px;
      animation: girar 12s linear infinite;
    }

    @keyframes flotar {
      0%,
      100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-10px);
      }
    }

    /* ---------- Pasos ---------- */
    .pasos {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: var(--espacio-4);
      margin-top: var(--espacio-6);
      list-style: none;
    }

    .paso {
      display: flex;
      align-items: flex-start;
      gap: var(--espacio-4);
      padding: var(--espacio-5);
      animation: aparecer var(--duracion-lenta) var(--curva-suave) backwards;
      animation-delay: var(--retraso, 0ms);
      transition:
        transform var(--duracion-media) var(--curva-suave),
        box-shadow var(--duracion-media) var(--curva-suave);
    }

    .paso:hover {
      transform: translateY(-3px);
      box-shadow: var(--sombra-md);
    }

    .paso__icono {
      display: grid;
      flex-shrink: 0;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      border-radius: var(--radio-md);
      background: var(--color-primario-suave);
      color: var(--color-enlace);
    }

    .paso__numero {
      color: var(--color-advertencia);
      font-size: var(--texto-xs);
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }

    .paso h3 {
      margin-block: 0.1rem 0.25rem;
      font-size: var(--texto-base);
    }

    .paso p {
      color: var(--color-texto-suave);
      font-size: var(--texto-sm);
    }

    /* ---------- Sección de exámenes ---------- */
    .seccion {
      margin-top: var(--espacio-12);
      scroll-margin-top: calc(var(--altura-navbar) + var(--espacio-4));
    }

    #titulo-examenes:focus {
      outline: none;
    }
  `;

  constructor() {
    super();
    this.shadowRoot.addEventListener('click', (evento) => {
      if (evento.target.closest('[data-accion="ver-examenes"]')) this.irAExamenes();
    });
  }

  plantilla() {
    const pasos = PASOS.map(
      (paso, indice) => `
        <li class="paso tarjeta" style="--retraso: ${indice * 90}ms">
          <span class="paso__icono">${icono(paso.icono)}</span>
          <div>
            <span class="paso__numero">Paso ${indice + 1}</span>
            <h3>${paso.titulo}</h3>
            <p>${paso.texto}</p>
          </div>
        </li>`
    ).join('');

    return `
      <section class="hero" aria-labelledby="titulo-inicio">
        <div class="hero__texto">
          <span class="hero__etiqueta">${icono('birrete')} Evaluación en línea</span>
          <h1 id="titulo-inicio">Presenta tus exámenes <span>desde cualquier lugar</span></h1>
          <p>
            Elige un examen, identifícate con tu número de documento y respóndelo antes de que
            el reloj llegue a cero. Al terminar verás tu resultado al instante.
          </p>
          <div class="hero__acciones">
            <button class="boton boton--acento boton--grande" type="button" data-accion="ver-examenes">
              ${icono('libro')} Ver exámenes disponibles
            </button>
            <a class="boton boton--claro boton--grande" href="#/login">
              ${icono('entrar')} Soy docente o administrativo
            </a>
          </div>
        </div>
        <div class="hero__ilustracion">${ILUSTRACION}</div>
      </section>

      <ol class="pasos" aria-label="Cómo presentar un examen">${pasos}</ol>

      <section class="seccion" id="examenes" aria-labelledby="titulo-examenes">
        <div class="encabezado-pagina">
          <div>
            <h2 id="titulo-examenes" tabindex="-1">Exámenes disponibles</h2>
            <p>Selecciona el examen que vas a presentar.</p>
          </div>
        </div>

        <div class="tarjeta">
          <div class="estado-vacio">
            ${icono('bandeja')}
            <h3>Aún no hay exámenes publicados</h3>
            <p>Cuando el personal de Acme School cree exámenes con preguntas, aparecerán aquí.</p>
          </div>
        </div>
      </section>`;
  }

  /** Desplaza la página hasta la lista de exámenes y mueve el foco allí (accesibilidad). */
  irAExamenes() {
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.$('#examenes').scrollIntoView({
      behavior: reducirMovimiento ? 'auto' : 'smooth',
      block: 'start',
    });
    this.$('#titulo-examenes').focus({ preventScroll: true });
  }
}

customElements.define('pagina-inicio', PaginaInicio);
