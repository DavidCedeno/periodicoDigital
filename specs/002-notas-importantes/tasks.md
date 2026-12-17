# Tareas de implementacion: notas importantes por categoria

## Fase 1: datos y placeholders

- [x] T001 Verificar que el modelo de nota exponga `category` e `isImportant` de forma compatible con el carrusel. Implementado y validado con prueba de notas destacada/no destacada y las cinco categorías.
- [x] T002 Revisar los datos placeholder existentes y corregir o conservar los identificadores usados por las notas. Los cinco IDs son únicos, siguen el patrón por categoría y se conservan sin cambios.
- [x] T003 Crear al menos dos notas importantes placeholder para la categoria Politica. Se conservó `demo-politica-1` y se añadió `demo-politica-2`; se retiró la marca destacada sobrante de Cultura.
- [x] T004 Crear al menos dos notas importantes placeholder para la categoria Policiaca. Se conservaron `demo-policiaca-1` y se añadió `demo-policiaca-2`, ambas marcadas como importantes.
- [x] T005 Mantener al menos una categoria sin destacadas de ejemplo para comprobar el estado vacio. Economía, Cultura y Deporte mantienen notas normales sin `isImportant`.
- [x] T006 Persistir las marcas y cambios de destacadas en las claves actuales de `localStorage`. Validado marcar/desmarcar una nota y restaurarla desde el almacenamiento simulado.

## Fase 2: filtro por categoria

- [x] T007 Implementar la derivacion de notas importantes filtrando primero por categoria activa y luego por `isImportant`. Implementada en `App.jsx`; el filtro se verificó con los datos persistidos actuales.
- [x] T008 Conectar el filtro al estado de categoria seleccionado en el menu principal. Probado con las cinco categorías; el banner recalcula al cambiar `aria-pressed`.
- [x] T009 Reiniciar el indice activo del carrusel al cambiar de categoria. `FeaturedSection` usa un índice local y el componente se recrea con `key={selectedCategory}`, reiniciando a 0.
- [x] T010 Mostrar exactamente "Sin notas importantes para mostrar" cuando la categoria no tenga destacadas. Implementado en `FeaturedSection` y probado en Economía/Deporte; el dato persistido puede cambiar el estado de Cultura.
- [x] T011 Evitar que una destacada de otra categoria aparezca en el carrusel actual. Probado con placeholders: cada destacada conserva su categoría y el filtro exige coincidencia exacta.

## Fase 3: carrusel destacado

- [x] T012 Reemplazar el banner global por una presentacion independiente por categoria. `FeaturedSection` renderiza una sola destacada activa para la categoría filtrada.
- [x] T013 Mostrar una nota destacada a la vez con encabezado, sub-encabezado o extracto breve. Validado en Política con una tarjeta, encabezado, extracto y enlace “Ver más”.
- [x] T014 Agregar indicador de posicion como "1 de 2". El carrusel muestra `1 de N` y una etiqueta accesible `Nota destacada 1 de N`; las categorías vacías no lo renderizan.
- [x] T015 Implementar boton anterior con etiqueta accesible. El botón usa navegación circular y cambia al último elemento desde el índice inicial cuando hay varias destacadas.
- [x] T016 Implementar boton siguiente con etiqueta accesible. Probado desde “1 de 2” hacia “2 de 2” y con anterior de regreso.
- [ ] T017 Configurar rotacion automatica cada 180 segundos.
- [ ] T018 Reiniciar el temporizador despues de navegacion manual.
- [ ] T019 Pausar el carrusel al recibir foco o al interactuar con sus controles.
- [ ] T020 Mantener el carrusel pausado cuando la preferencia indique reducir movimiento.
- [ ] T021 Mantener independiente el carrusel de notas importantes del carrusel de anuncios.

## Fase 4: vista completa de destacada

- [ ] T022 Conservar la ruta existente de detalle para notas importantes.
- [ ] T023 Agregar accion "Ver mas" a la nota activa del carrusel.
- [ ] T024 Abrir la vista completa ocupando el area de notas importantes y noticias del dia.
- [ ] T025 Conservar visibles menu principal, anuncios y pie de pagina en la vista completa.
- [ ] T026 Mostrar encabezado, sub-encabezado, contenido, autor, fecha y fotos disponibles.
- [ ] T027 Agregar opcion visible para volver a la portada de la categoria activa.
- [ ] T028 Guardar la categoria activa antes de abrir el detalle y restaurarla al volver.
- [ ] T029 Conservar el historial del navegador para navegacion atras y adelante.

## Fase 5: administracion y persistencia

- [ ] T030 Mantener disponible el checkbox de nota importante en el formulario reutilizable.
- [ ] T031 Actualizar el carrusel inmediatamente al marcar una nota como importante.
- [ ] T032 Actualizar el carrusel inmediatamente al desmarcar una nota importante.
- [ ] T033 Eliminar una destacada y ajustar el indice activo sin dejar referencias invalidas.
- [ ] T034 Persistir cambios de destacado, categorias y datos editoriales en `localStorage`.
- [ ] T035 Recuperar las destacadas despues de recargar sin alterar los anuncios.

## Fase 6: diseno responsive y verificacion

- [ ] T036 Mantener dimensiones estables del carrusel para evitar desplazamiento del layout.
- [ ] T037 Implementar estados vacios con estilo consistente en todas las categorias.
- [ ] T038 Verificar las destacadas de Politica en escritorio y movil.
- [ ] T039 Verificar las destacadas de Policiaca en escritorio y movil.
- [ ] T040 Verificar el estado vacio en Economia, Cultura y Deporte.
- [ ] T041 Verificar rotacion manual y automatica de 180 segundos.
- [ ] T042 Verificar que el carrusel de anuncios siga funcionando con su intervalo propio.
- [ ] T043 Verificar "Volver" desde una destacada y comprobar la categoria restaurada.
- [ ] T044 Verificar que todo el texto visible permanezca en espanol.
- [ ] T045 Revisar desbordamiento, solapamiento y foco con teclado en 320, 375, 768 y 1280 px.
- [ ] T046 Ejecutar `npm run build` y corregir errores sin incorporar paquetes adicionales.

## Criterio de cierre

- Cada categoria muestra solo sus notas importantes.
- Los placeholders existen al menos para Politica y Policiaca.
- El carrusel destacado rota cada 3 minutos y admite controles manuales accesibles.
- Las categorias sin destacadas muestran el mensaje acordado.
- La vista completa conserva menu, anuncios y pie de pagina.
- Volver restaura la categoria activa.
- Los cambios de destacado persisten en `localStorage`.
- No se modifica el carrusel de anuncios ni se agregan dependencias nuevas.
