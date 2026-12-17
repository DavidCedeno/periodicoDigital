import { createAdvertisement } from '../models/advertisement.js';
import { createArticle } from '../models/article.js';

export const placeholderArticles = [
  createArticle({
    id: 'demo-politica-1',
    category: 'Política',
    heading: 'Ejemplo: una mesa vecinal propone mejoras para el barrio',
    subheading: 'Contenido de demostración sobre participación ciudadana.',
    content:
      'Este texto de ejemplo presenta una propuesta comunitaria y sirve para visualizar el encabezado, el sub-encabezado y la vista previa de una nota.\n\nEl contenido completo se reemplazará por información editorial cuando esté disponible.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
    isImportant: true,
  }),
  createArticle({
    id: 'demo-politica-2',
    category: 'Política',
    heading: 'Ejemplo: el distrito anuncia una agenda pública de proyectos',
    subheading: 'Información de muestra sobre reuniones y prioridades locales.',
    content:
      'Esta nota placeholder presenta una agenda pública ficticia para probar el carrusel de Política.\n\nLos detalles reales deberán incorporarse cuando exista información confirmada.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
    isImportant: true,
  }),
  createArticle({
    id: 'demo-policiaca-1',
    category: 'Policiaca',
    heading: 'Ejemplo: jornada informativa sobre prevención comunitaria',
    subheading: 'Nota de muestra para la sección Policiaca.',
    content:
      'Este contenido ficticio permite comprobar cómo se presentan notas de la sección Policiaca sin atribuir hechos a personas o instituciones reales.\n\nLa nota completa puede incluir más detalles cuando se agregue contenido editorial verificado.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
    isImportant: true,
  }),
  createArticle({
    id: 'demo-policiaca-2',
    category: 'Policiaca',
    heading: 'Ejemplo: vecinos participan en una jornada preventiva',
    subheading: 'Información de muestra sobre seguridad y colaboración comunitaria.',
    content:
      'Esta nota placeholder presenta una jornada preventiva ficticia para probar el carrusel de Policiaca.\n\nLos detalles reales deberán incorporarse cuando exista información confirmada.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
    isImportant: true,
  }),
  createArticle({
    id: 'demo-economia-1',
    category: 'Economía',
    heading: 'Ejemplo: feria local reúne proyectos de emprendimiento',
    subheading: 'Contenido de demostración sobre actividad económica local.',
    content:
      'Este texto de muestra describe una feria ficticia para que la sección Economía tenga contenido visible durante el desarrollo.\n\nLos datos y las declaraciones de una publicación real deberán verificarse antes de su uso.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
  }),
  createArticle({
    id: 'demo-cultura-1',
    category: 'Cultura',
    heading: 'Ejemplo: biblioteca prepara una agenda cultural abierta',
    subheading: 'Nota de muestra para la sección Cultura.',
    content:
      'Este contenido ficticio permite visualizar una nota cultural con encabezado, sub-encabezado y más de un párrafo.\n\nLa programación, fechas y participantes se completarán con información confirmada.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
  }),
  createArticle({
    id: 'demo-deporte-1',
    category: 'Deporte',
    heading: 'Ejemplo: encuentro deportivo juvenil inicia nueva temporada',
    subheading: 'Contenido de demostración para la sección Deporte.',
    content:
      'Este texto ficticio sirve para probar la presentación de una noticia deportiva y su vista previa.\n\nLos resultados y nombres de participantes se añadirán únicamente con datos confirmados.',
    author: 'Redacción de ejemplo',
    date: '2026-12-14',
  }),
];

export const placeholderFeaturedArticles = placeholderArticles.filter(
  (article) => article.isImportant,
);

export const placeholderAdvertisements = [
  createAdvertisement({
    id: 'demo-advertisement-1',
    category: 'Economía',
    heading: 'Anuncio de ejemplo: servicios para tu hogar',
    subheading: 'Espacio reservado para información comercial.',
    content:
      'Este anuncio de demostración muestra cómo aparecerá una publicación comercial. Reemplaza el texto con el material aprobado por el anunciante.',
    author: 'Anunciante de ejemplo',
    date: '2026-12-14',
  }),
  createAdvertisement({
    id: 'demo-advertisement-2',
    category: 'Economía',
    heading: 'Anuncio de ejemplo: productos de temporada',
    subheading: 'Contenido comercial de muestra.',
    content:
      'Este espacio permite revisar la presentación de un segundo anuncio antes de cargar campañas reales.',
    author: 'Anunciante de ejemplo',
    date: '2026-12-14',
  }),
  createAdvertisement({
    id: 'demo-advertisement-3',
    category: 'Cultura',
    heading: 'Anuncio de ejemplo: actividades para la comunidad',
    subheading: 'Espacio reservado para un evento o servicio.',
    content:
      'El contenido de este anuncio es ficticio y se utiliza para visualizar la sección publicitaria.',
    author: 'Anunciante de ejemplo',
    date: '2026-12-14',
  }),
];