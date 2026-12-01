/**
 * SERVICIO DE TEMA (claro / oscuro)
 * ---------------------------------
 * El tema se guarda en el atributo data-tema de <html>. Todas las variables
 * de color de css/variables.css cambian según ese atributo, así que no hace
 * falta tocar los componentes.
 *
 * La preferencia del usuario queda guardada en localStorage. Si nunca ha
 * elegido, se respeta la configuración del sistema operativo (ver el script
 * en línea del <head> de index.html, que aplica el tema antes de pintar).
 */

const CLAVE_TEMA = 'acme_tema';

/** Color de la barra del navegador en móviles según el tema. */
const COLOR_NAVEGADOR = {
  claro: '#1e40af',
  oscuro: '#0b1220',
};

/** @returns {'claro' | 'oscuro'} Tema activo en este momento. */
export function obtenerTema() {
  return document.documentElement.dataset.tema === 'oscuro' ? 'oscuro' : 'claro';
}

/** Ajusta el color de la barra del navegador (meta theme-color) al tema activo. */
export function sincronizarColorNavegador() {
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', COLOR_NAVEGADOR[obtenerTema()]);
}

/**
 * Aplica un tema, lo guarda y avisa al resto de la aplicación
 * con el evento global "tema:cambio".
 * @param {'claro' | 'oscuro'} tema
 */
export function aplicarTema(tema) {
  document.documentElement.dataset.tema = tema;
  sincronizarColorNavegador();

  try {
    localStorage.setItem(CLAVE_TEMA, tema);
  } catch {
    // Si el almacenamiento no está disponible el tema funciona igual, solo que no se recuerda.
  }

  window.dispatchEvent(new CustomEvent('tema:cambio', { detail: { tema } }));
}

/** Cambia de claro a oscuro y viceversa. */
export function alternarTema() {
  aplicarTema(obtenerTema() === 'oscuro' ? 'claro' : 'oscuro');
}
