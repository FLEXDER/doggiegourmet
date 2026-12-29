/* Punto de entrada: carga los estilos y monta la app en #root. */
import { createRoot } from 'react-dom/client';
import { App } from './app';
import './styles.css';

// Al recargar, el navegador regresaba a la altura donde estabas (por ejemplo, el pie).
// Con esto cada carga empieza desde arriba de la página.
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

createRoot(document.getElementById('root')).render(<App/>);
