/**
 * PUNTO DE ENTRADA DE LA APLICACIÓN
 * ---------------------------------
 * Al importar cada componente, su archivo ejecuta customElements.define(),
 * con lo que el navegador "aprende" las nuevas etiquetas HTML
 * (<barra-navegacion>, <pie-pagina>, <pagina-inicio>...) y las dibuja.
 */
import './componentes/layout/barra-navegacion.js';
import './componentes/layout/pie-pagina.js';
import './componentes/paginas/pagina-inicio.js';

import { sincronizarColorNavegador } from './servicios/servicio-tema.js';

sincronizarColorNavegador();

// Enlace "Saltar al contenido principal": mueve el foco al <main> sin
// modificar la URL (más adelante la URL se usará para navegar entre páginas).
document.querySelector('.saltar-contenido')?.addEventListener('click', (evento) => {
  evento.preventDefault();
  document.getElementById('contenido-principal')?.focus();
});
