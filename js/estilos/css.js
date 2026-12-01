/**
 * Convierte texto CSS en una hoja de estilos construible (CSSStyleSheet).
 *
 * Se usa como "etiqueta" de una plantilla literal:
 *
 *    const estilos = css`
 *      :host { display: block; }
 *    `;
 *
 * Ventaja: la misma hoja se comparte entre todos los Shadow DOM que la
 * adopten (adoptedStyleSheets) sin duplicarse en memoria.
 *
 * @param {TemplateStringsArray} partes - Fragmentos de texto de la plantilla.
 * @param {...any} valores - Valores interpolados con ${}.
 * @returns {CSSStyleSheet}
 */
export function css(partes, ...valores) {
  const hoja = new CSSStyleSheet();
  hoja.replaceSync(String.raw(partes, ...valores));
  return hoja;
}
