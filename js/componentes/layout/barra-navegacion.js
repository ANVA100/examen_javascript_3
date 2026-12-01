import { ComponenteBase } from '../componente-base.js';
import { css } from '../../estilos/css.js';
import { icono } from '../iconos.js';
import { obtenerTema, alternarTema } from '../../servicios/servicio-tema.js';

/** Birrete del logo (el fondo azul se pinta con CSS para que siga el tema). */
const LOGO = `
  <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path d="M32 15 55 25.5 32 36 9 25.5Z" fill="#ffffff"/>
    <path d="M19 30.5V40c0 4 6 7 13 7s13-3 13-7v-9.5l-13 6Z" fill="#ffffff" fill-opacity="0.85"/>
    <path d="M52 27v12" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="52" cy="41.5" r="3" fill="#f59e0b"/>
  </svg>`;

/**
 * <barra-navegacion>
 * ------------------
 * Barra superior fija con la marca, los enlaces de navegación, el botón de
 * tema claro/oscuro y el acceso al área privada. En pantallas pequeñas los
 * enlaces se agrupan en un menú desplegable (botón "hamburguesa").
 */
class BarraNavegacion extends ComponenteBase {
  static estilos = css`
    :host {
      position: sticky;
      top: 0;
      z-index: var(--z-navbar);
    }

    .barra {
      position: relative;
      border-bottom: 1px solid var(--color-borde);
      background: var(--color-superficie);
      background: color-mix(in srgb, var(--color-superficie) 85%, transparent);
      backdrop-filter: saturate(180%) blur(14px);
      -webkit-backdrop-filter: saturate(180%) blur(14px);
      transition: box-shadow var(--duracion-media) var(--curva-suave);
    }

    /* Sombra cuando la página se desplaza hacia abajo */
    :host([elevada]) .barra {
      box-shadow: var(--sombra-md);
    }

    .barra__contenido {
      display: flex;
      align-items: center;
      gap: var(--espacio-4);
      max-width: var(--ancho-maximo);
      height: var(--altura-navbar);
      margin-inline: auto;
      padding-inline: var(--espacio-4);
    }

    @media (min-width: 768px) {
      .barra__contenido {
        padding-inline: var(--espacio-6);
      }
    }

    /* ---------- Marca ---------- */
    .marca {
      display: inline-flex;
      align-items: center;
      gap: 0.65rem;
      margin-right: auto;
      border-radius: var(--radio-md);
      color: var(--color-texto);
      text-decoration: none;
    }

    .marca__logo {
      display: grid;
      place-items: center;
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 12px;
      background: var(--degradado-marca);
      box-shadow: var(--sombra-sm);
      transition: transform var(--duracion-media) var(--curva-rebote);
    }

    .marca__logo svg {
      width: 100%;
      height: 100%;
    }

    .marca:hover .marca__logo {
      transform: rotate(-6deg) scale(1.06);
    }

    .marca__texto {
      display: grid;
      line-height: 1.15;
    }

    .marca__texto strong {
      font-family: var(--fuente-titulos);
      font-size: 1.05rem;
      font-weight: 700;
    }

    .marca__texto small {
      color: var(--color-texto-tenue);
      font-size: var(--texto-xs);
    }

    /* ---------- Navegación ---------- */
    .nav {
      display: flex;
      align-items: center;
      gap: var(--espacio-4);
    }

    .nav__lista {
      display: flex;
      gap: var(--espacio-1);
      list-style: none;
    }

    .nav__enlace {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.85rem;
      border-radius: var(--radio-md);
      color: var(--color-texto-suave);
      font-size: var(--texto-sm);
      font-weight: 500;
      text-decoration: none;
      transition:
        background-color var(--duracion-rapida) var(--curva-suave),
        color var(--duracion-rapida) var(--curva-suave);
    }

    .nav__enlace:hover {
      background: var(--color-superficie-3);
      color: var(--color-texto);
    }

    .nav__enlace[aria-current='page'] {
      background: var(--color-primario-suave);
      color: var(--color-enlace);
      font-weight: 600;
    }

    .nav__acciones {
      display: flex;
      align-items: center;
      gap: var(--espacio-2);
    }

    /* El ícono del botón de tema entra girando cada vez que cambia */
    .boton-tema svg {
      animation: entrar-girando var(--duracion-lenta) var(--curva-rebote);
    }

    @keyframes entrar-girando {
      from {
        opacity: 0;
        transform: rotate(-90deg) scale(0.5);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    .barra__menu {
      display: none;
    }

    /* ---------- Móvil: menú desplegable ---------- */
    @media (max-width: 860px) {
      .barra__menu {
        display: inline-flex;
      }

      .nav {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        flex-direction: column;
        align-items: stretch;
        gap: var(--espacio-3);
        padding: var(--espacio-4);
        border-bottom: 1px solid var(--color-borde);
        background: var(--color-superficie);
        box-shadow: var(--sombra-lg);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-8px);
        transition:
          opacity var(--duracion-media) var(--curva-suave),
          transform var(--duracion-media) var(--curva-suave),
          visibility 0s linear var(--duracion-media);
      }

      :host([menu-abierto]) .nav {
        opacity: 1;
        visibility: visible;
        transform: none;
        transition-delay: 0s;
      }

      .nav__lista {
        flex-direction: column;
      }

      .nav__enlace {
        width: 100%;
        padding: 0.75rem 1rem;
        font-size: var(--texto-base);
      }

      .nav__acciones {
        justify-content: space-between;
        padding-top: var(--espacio-3);
        border-top: 1px solid var(--color-borde);
      }
    }

    @media (max-width: 380px) {
      .marca__texto small {
        display: none;
      }
    }
  `;

  constructor() {
    super();

    // Se guardan las funciones "enlazadas" (bind) para poder quitar los
    // listeners globales cuando el componente se desconecta.
    this.alCambiarRuta = this.alCambiarRuta.bind(this);
    this.actualizarBotonTema = this.actualizarBotonTema.bind(this);
    this.alDesplazar = this.alDesplazar.bind(this);
    this.alPresionarTecla = this.alPresionarTecla.bind(this);
    this.alHacerClickFuera = this.alHacerClickFuera.bind(this);

    // Delegación de eventos: un único listener en el Shadow DOM atiende todos
    // los clics, y sigue funcionando aunque el HTML interno se vuelva a pintar.
    this.shadowRoot.addEventListener('click', (evento) => this.alHacerClick(evento));
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('hashchange', this.alCambiarRuta);
    window.addEventListener('tema:cambio', this.actualizarBotonTema);
    window.addEventListener('scroll', this.alDesplazar, { passive: true });
    document.addEventListener('keydown', this.alPresionarTecla);
    document.addEventListener('click', this.alHacerClickFuera);
  }

  disconnectedCallback() {
    window.removeEventListener('hashchange', this.alCambiarRuta);
    window.removeEventListener('tema:cambio', this.actualizarBotonTema);
    window.removeEventListener('scroll', this.alDesplazar);
    document.removeEventListener('keydown', this.alPresionarTecla);
    document.removeEventListener('click', this.alHacerClickFuera);
  }

  /**
   * Enlaces que se muestran en el menú.
   * Más adelante (parte de autenticación) se agregan los del área privada.
   */
  obtenerEnlaces() {
    return [{ ruta: '/', texto: 'Exámenes disponibles', icono: 'libro' }];
  }

  plantilla() {
    const enlaces = this.obtenerEnlaces()
      .map(
        (enlace) => `
          <li>
            <a class="nav__enlace" href="#${enlace.ruta}" data-ruta="${enlace.ruta}">
              ${icono(enlace.icono)}<span>${enlace.texto}</span>
            </a>
          </li>`
      )
      .join('');

    return `
      <header class="barra">
        <div class="barra__contenido">
          <a class="marca" href="#/" aria-label="Acme School, ir al inicio">
            <span class="marca__logo">${LOGO}</span>
            <span class="marca__texto">
              <strong>Acme School</strong>
              <small>Plataforma de exámenes</small>
            </span>
          </a>

          <button class="boton boton--fantasma boton--icono barra__menu" type="button"
                  data-accion="menu" aria-expanded="false" aria-controls="menu-principal"
                  aria-label="Abrir menú">
            ${icono('menu')}
          </button>

          <nav class="nav" id="menu-principal" aria-label="Navegación principal">
            <ul class="nav__lista">${enlaces}</ul>

            <div class="nav__acciones">
              <button class="boton boton--fantasma boton--icono boton-tema" type="button"
                      data-accion="tema"></button>
              <a class="boton boton--primario" href="#/login">
                ${icono('entrar')}<span>Ingresar</span>
              </a>
            </div>
          </nav>
        </div>
      </header>`;
  }

  alRenderizar() {
    this.marcarEnlaceActivo();
    this.actualizarBotonTema();
    this.alDesplazar();
  }

  /** Atiende los clics dentro del componente. */
  alHacerClick(evento) {
    const accion = evento.target.closest('[data-accion]')?.dataset.accion;

    if (accion === 'menu') this.alternarMenu();
    if (accion === 'tema') alternarTema();

    // En móvil, al elegir un enlace se cierra el menú
    if (evento.target.closest('a')) this.cerrarMenu();
  }

  /** Ruta actual sin el "#" ni parámetros de consulta. Ej: "#/login?x=1" -> "/login" */
  obtenerRutaActual() {
    return location.hash.replace(/^#/, '').split('?')[0] || '/';
  }

  /** Resalta el enlace de la sección en la que se encuentra el usuario. */
  marcarEnlaceActivo() {
    const rutaActual = this.obtenerRutaActual();

    this.$$('.nav__enlace').forEach((enlace) => {
      const ruta = enlace.dataset.ruta;
      const activo =
        ruta === '/' ? rutaActual === '/' : rutaActual === ruta || rutaActual.startsWith(`${ruta}/`);

      if (activo) enlace.setAttribute('aria-current', 'page');
      else enlace.removeAttribute('aria-current');
    });
  }

  /** Cambia el ícono y la etiqueta del botón de tema según el tema activo. */
  actualizarBotonTema() {
    const boton = this.$('[data-accion="tema"]');
    if (!boton) return;

    const esOscuro = obtenerTema() === 'oscuro';
    const texto = esOscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';

    boton.innerHTML = icono(esOscuro ? 'sol' : 'luna');
    boton.setAttribute('aria-label', texto);
    boton.title = texto;
  }

  /** Abre o cierra el menú móvil. */
  alternarMenu(abrir = !this.hasAttribute('menu-abierto')) {
    this.toggleAttribute('menu-abierto', abrir);

    const boton = this.$('[data-accion="menu"]');
    boton.setAttribute('aria-expanded', String(abrir));
    boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    boton.innerHTML = icono(abrir ? 'cerrar' : 'menu');
  }

  cerrarMenu() {
    if (this.hasAttribute('menu-abierto')) this.alternarMenu(false);
  }

  alCambiarRuta() {
    this.cerrarMenu();
    this.marcarEnlaceActivo();
  }

  /** Agrega sombra a la barra cuando la página no está en la parte superior. */
  alDesplazar() {
    this.toggleAttribute('elevada', window.scrollY > 8);
  }

  /** La tecla Escape cierra el menú móvil y devuelve el foco al botón. */
  alPresionarTecla(evento) {
    if (evento.key === 'Escape' && this.hasAttribute('menu-abierto')) {
      this.cerrarMenu();
      this.$('[data-accion="menu"]').focus();
    }
  }

  /** Un clic fuera de la barra cierra el menú móvil. */
  alHacerClickFuera(evento) {
    if (!evento.composedPath().includes(this)) this.cerrarMenu();
  }
}

customElements.define('barra-navegacion', BarraNavegacion);
