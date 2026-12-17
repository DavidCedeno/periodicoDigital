# Tareas de implementacion: periodico digital

## Fase 0: autorizacion y preparacion

- [x] T001 Confirmar autorizacion e instalar `react`, `react-dom`, `vite` y `@vitejs/plugin-react`. Instalacion autorizada y completada; `npm ls --depth=0` confirma las cuatro dependencias.
- [x] T002 Crear el proyecto minimo React + Vite, configurar los comandos de desarrollo y compilacion, y comprobar que la aplicacion vacia inicia. Validado con `npm run build` y el servidor Vite en `http://127.0.0.1:5173/`. Depende de T001.
- [x] T003 Definir la estructura de componentes y estilos del proyecto, manteniendo las dependencias adicionales en cero. Validado con `npm run build`, renderizado en navegador y medición sin desbordamiento horizontal en móvil y escritorio.

## Fase 1: datos y persistencia

- [x] T004 Definir la estructura de una nota con identificador, categoria, encabezado, sub-encabezado, contenido, autor, fecha, fotos y marca de nota importante. Implementada en `src/models/article.js` y validada con una prueba de la fábrica y `npm run build`.
- [x] T005 Definir la estructura de un anuncio con los campos compartidos con una nota y una marca que lo identifique como anuncio. Implementada en `src/models/advertisement.js`, reutilizando `createArticle`; validada con una prueba de campos y `npm run build`.
- [x] T006 Crear datos placeholder para las cinco categorias, notas importantes, noticias del dia y anuncios. Implementados en `src/data/placeholderData.js`: cinco notas (una por categoria), dos destacadas y tres anuncios; cobertura, marcas e IDs unicos validados con Node y `npm run build`.
- [x] T007 Implementar lectura y escritura de notas y anuncios en `localStorage`, con carga inicial de placeholders cuando no haya datos guardados. Implementado en `src/data/storage.js` y conectado a la portada; validados fallback, guardado/recarga y renderizado de 5 notas y 3 anuncios.
- [x] T008 Manejar datos guardados invalidos o incompatibles sin bloquear la carga de la portada. `src/data/storage.js` captura errores de lectura/JSON y valida esquema, categorias, fotos e IDs unicos; usa placeholders solo para la coleccion invalida. Validado con casos corruptos, incompatibles y mixtos, y `npm run build`.

## Fase 2: estructura visual y navegacion

- [x] T009 Crear el menu principal con Politica, Policiaca, Economia, Cultura y Deporte, y permitir seleccionar una categoria. Los botones comparten `ARTICLE_CATEGORIES`, exponen `aria-pressed` y actualizan la selección controlada en `App`; probado en navegador.
- [x] T010 Crear la seccion principal de notas importantes en un banner de ancho completo. La primera nota destacada ocupa todo el ancho como banner editorial; las destacadas restantes aparecen debajo. Validado en escritorio y movil sin desbordamiento.
- [x] T011 Crear la seccion de noticias del dia y filtrar su contenido por la categoria seleccionada. `App` entrega a `NewsSection` solo las notas de la categoria activa; probado en navegador para las cinco categorias.
- [x] T012 Crear el pie de pagina con correo y enlaces de redes sociales placeholder. El correo usa `mailto:` y los enlaces de Instagram/Facebook están identificados como ejemplos; reemplazar por las cuentas oficiales cuando estén disponibles.
- [x] T013 Adaptar menu, banner, noticias, anuncios y pie de pagina a escritorio y movil. Se añadieron ajustes de tablet y movil; se validó sin desbordamiento en 320, 375, 700, 768 y 1280 px.

## Fase 3: vistas de lectura y anuncios

- [x] T014 Mostrar en cada nota y anuncio el encabezado y una vista previa equivalente a la mitad del primer parrafo, con una accion para abrir el contenido. `StoryPreview` comparte el calculo y expande/contrae el contenido completo en destacadas, noticias y anuncios; probado en navegador.
- [x] T015 Crear la vista de nota completa en una pagina propia y conservar visible la seccion de anuncios. Se implementó la ruta interna `/notas/:id`, con historial atrás/adelante, acceso directo, contenido y fotos de la nota; los anuncios permanecen en la columna lateral.
- [x] T016 Crear la columna de anuncios con un carrusel vertical que avance entre anuncios. Muestra una diapositiva, avanza cada 6 segundos y ofrece controles anterior/siguiente/pausa; pausa con foco o puntero y respeta movimiento reducido. Probado manualmente y con autoplay.
- [x] T017 Crear la vista de anuncio en una pagina separada que ocupe todo el espacio disponible. La ruta `/anuncios/:id` muestra el anuncio a pantalla completa, admite acceso directo y mantiene retorno a portada; validada en escritorio y movil.

## Fase 4: acceso y administracion

- [x] T018 Crear el formulario de acceso simulado con campos de correo y contrasena; el acceso solo habilita la administracion y no protege la lectura publica. Implementado con diálogo nativo y sesión en memoria; probaron entrada, salida, Escape y lectura pública. La validación de credenciales de demostración queda en T019.
- [x] T019 Definir y mostrar un mecanismo de credenciales de demostracion sin presentarlo como autenticacion segura ni usar un servicio externo. Credenciales públicas definidas en `src/auth/demoCredentials.js` y mostradas en el diálogo; validación local rechaza valores incorrectos.
- [x] T020 Crear el formulario reutilizable de alta y edicion con encabezado, sub-encabezado, contenido, autor, fecha, categoria e imagenes. Implementado como `ArticleEditorForm`/`ArticleEditorDialog` con valores iniciales y borrador temporal; validado en escritorio y móvil sin publicar ni aumentar `localStorage`.
- [x] T021 Permitir crear, editar y eliminar notas, reflejando cada cambio en `localStorage`. La administración puede publicar, editar y confirmar la eliminación de notas; los cambios actualizan el estado y se persisten en la clave de artículos. Probado con alta, edición, recarga y eliminación hasta volver al conteo base.
- [x] T022 Permitir marcar o desmarcar notas importantes y actualizar el banner principal. El formulario incluye el checkbox `isImportant`; publicar o editar respeta el estado elegido y el banner se calcula desde las notas marcadas. Validado creando, marcando, desmarcando y limpiando una nota de prueba.
- [x] T023 Permitir crear, editar y eliminar anuncios, reflejando cada cambio en `localStorage`. La administración puede crear, editar y confirmar la eliminación de anuncios; el carrusel y la vista independiente usan la colección persistida. Probado con alta, edición, recarga y eliminación hasta volver al conteo base.
- [x] T024 Implementar seleccion y vista previa de fotos con validacion de formato y tamano; guardar las imagenes de forma compatible con la persistencia local y controlar el limite de almacenamiento. Se admiten JPEG/PNG/WEBP, máximo 3 fotos, 1 MB por archivo y 2 MB totales por elemento; las imágenes se redimensionan y se guardan como JPEG. Validado formato, preview, persistencia y restauración a los conteos base.

## Fase 5: verificacion

- [x] T025 Verificar que la lectura de la portada sea publica y que el acceso simulado habilite las acciones de administracion. Probado sin sesión, en detalle público, con credenciales incorrectas y correctas, al cerrar sesión y al recargar; los datos persisten y el estado admin no persiste.
- [x] T026 Verificar el filtrado por categoria, las notas importantes, las vistas previas y la apertura de notas completas. Recorrido probado en las cinco categorías, 2 destacadas visibles, extracto aproximado de la mitad del primer párrafo y detalle con anuncios.
- [x] T027 Verificar el avance del carrusel, la apertura independiente de anuncios y las operaciones CRUD de notas y anuncios. Probados controles anterior/siguiente/pausa, ruta `/anuncios/:id`, edición y eliminación temporales de anuncios y restauración del conteo base.
- [x] T028 Recargar la aplicacion y comprobar que las notas, anuncios y fotos guardados sigan disponibles en el mismo navegador. Probadas colección temporal con nota destacada y anuncio, ambos con fotografía JPEG; después de recarga permanecieron visibles y al limpiar las claves el sistema restauró 5 notas y 3 anuncios placeholder.
- [x] T029 Revisar que todos los textos visibles esten en espanol, que los placeholders cubran todas las secciones y que la interfaz no se desborde en escritorio ni movil. Revisados portada, detalle de nota, detalle de anuncio y diálogos; sin desbordamiento en 320, 375, 768 y 1280 px y sin texto visible detectado fuera del español.
- [x] T030 Ejecutar la compilacion de produccion y corregir errores encontrados sin incorporar dependencias de prueba no aprobadas. `npm run build` terminó limpio, `dist` se generó, VS Code no reporta diagnósticos y las rutas raíz, nota y anuncio cargaron sin desbordamiento, imágenes fallidas ni overlays de error.

## Criterio de cierre

- La aplicacion inicia y compila correctamente.
- Se cumplen los recorridos de lectura, categorias, anuncios, acceso simulado y administracion descritos en el spec.
- Los cambios persisten entre visitas en el mismo navegador mediante `localStorage`.
- No se instala ningun paquete sin autorizacion explicita.
