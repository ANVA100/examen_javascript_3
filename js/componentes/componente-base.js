import { estilosCompartidos } from '../estilos/estilos-compartidos.js';

/**
 * ComponenteBase
 * --------------
 * Clase padre de todos los Web Components de la aplicación.
 *
 * - Crea el Shadow DOM: el HTML y el CSS del componente quedan encapsulados.
 * - Adopta la hoja de estilos compartida + los estilos propios del componente
 *   (definidos en la propiedad estática "estilos" de cada clase hija).
 * - Ofrece utilidades comunes: renderizar(), $(), $$() y emitir().
 *
 * Ciclo de vida:
 *   connectedCallback() -> renderizar() -> plantilla() + alRenderizar()
 */
export class ComponenteBase extends HTMLElement {
  /** Estilos propios del componente (CSSStyleSheet). Las clases hijas lo sobrescriben. */
  static estilos = null;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const estilosPropios = this.constructor.estilos;
    this.shadowRoot.adoptedStyleSheets = estilosPropios
      ? [estilosCompartidos, estilosPropios]
      : [estilosCompartidos];
  }

  /** Se ejecuta cuando el elemento se inserta en el documento. */
  connectedCallback() {
    this.renderizar();
  }

  /**
   * Devuelve el HTML del componente como texto.
   * Cada clase hija implementa su propia plantilla.
   * @returns {string}
   */
  plantilla() {
    return '';
  }

  /** Pinta la plantilla dentro del Shadow DOM y ejecuta el gancho alRenderizar(). */
  renderizar() {
    this.shadowRoot.innerHTML = this.plantilla();
    this.alRenderizar();
  }

  /** Gancho opcional: se llama después de cada renderizado (enlazar datos, enfocar, etc.). */
  alRenderizar() {}

  /** Atajo de querySelector dentro del Shadow DOM. */
  $(selector) {
    return this.shadowRoot.querySelector(selector);
  }

  /** Atajo de querySelectorAll dentro del Shadow DOM (devuelve un arreglo). */
  $$(selector) {
    return Array.from(this.shadowRoot.querySelectorAll(selector));
  }

  /**
   * Dispara un evento personalizado que puede escucharse fuera del componente.
   * "composed: true" le permite atravesar el límite del Shadow DOM.
   * @param {string} nombre - Nombre del evento (ej. 'usuario-guardado').
   * @param {object} [detalle] - Datos que viajan con el evento (evento.detail).
   */
  emitir(nombre, detalle = {}) {
    this.dispatchEvent(
      new CustomEvent(nombre, { detail: detalle, bubbles: true, composed: true })
    );
  }
}
