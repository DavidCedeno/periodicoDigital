# Plan de implementacion: notas importantes por categoria

## Objetivo
- Mostrar en cada categoria del periodico sus propias notas importantes.
- Mantener separado el carrusel de notas importantes del carrusel de anuncios.
- Permitir lectura completa y retorno a la portada de la categoria activa.

## Decisiones confirmadas
- Se usa el termino "categorias del periodico" para las secciones: Politica, Policiaca, Economia, Cultura y Deporte.
- Los placeholders iniciales incluyen al menos dos notas importantes para Politica y dos para Policiaca.
- La portada de notas importantes muestra solo las notas cuya categoria coincide con la seleccionada y cuyo campo `isImportant` sea verdadero.
- El carrusel de notas importantes avanza automaticamente cada 3 minutos.
- El usuario puede rotar manualmente las notas mediante botones anterior y siguiente.
- El carrusel se pausa mientras el usuario lo controla, tiene el foco o la pagina usa movimiento reducido.
- Los anuncios mantienen su propio carrusel y intervalo independientes.
- Al abrir "Ver mas", se ocultan las vistas de la portada que no deban compartir espacio: encabezado de portada y noticias del dia.
- Se conservan el menu principal, los anuncios y el pie de pagina.
- La opcion de regreso restaura la categoria activa antes de abrir la nota.
- Si una categoria no tiene notas importantes se muestra exactamente: "Sin notas importantes para mostrar".
- No se requieren paquetes adicionales.

## Fases de trabajo

1. **Definir datos por categoria**
   - Confirmar que las notas existentes incluyen categoria e `isImportant`.
   - Agregar al menos cuatro placeholders: dos para Politica y dos para Policiaca.
   - Mantener las notas placeholders marcadas como importantes y diferenciadas del resto de las noticias.

2. **Filtrar las notas destacadas**
   - Derivar las destacadas de la coleccion cargada desde `localStorage`.
   - Filtrar primero por categoria activa y luego por `isImportant`.
   - Usar una coleccion vacia para presentar el estado "Sin notas importantes para mostrar".
   - Evitar que las notas destacadas aparezcan sin control en otras categorias.

3. **Implementar carrusel de notas importantes**
   - Crear un carrusel independiente del carrusel de anuncios.
   - Mostrar una nota destacada a la vez dentro de su categoria.
   - Iniciar una rotacion automatica de 180 segundos.
   - Reiniciar o ajustar el temporizador al cambiar de categoria.
   - Agregar botones anterior y siguiente con etiquetas accesibles.
   - Pausar la rotacion al recibir foco o interactuar con el carrusel.
   - Desactivar movimiento automatico cuando la preferencia del usuario sea reducir movimiento.

4. **Diseñar el contenido destacado**
   - Mostrar encabezado y sub-encabezado o extracto breve del contenido.
   - Mostrar indicador de posicion, por ejemplo "1 de 2".
   - Mantener una grilla estable para que el carrusel no desplace el resto del periodico.
   - Usar estados vacios cuando la categoria no tenga destacadas.

5. **Implementar vista completa de nota destacada**
   - Abrir la ruta existente de detalle desde la accion "Ver mas".
   - Ocultar las secciones de portada destacada y noticias del dia.
   - Conservar menu principal, anuncios y pie de pagina.
   - Conservar encabezado, sub-encabezado, autor, fecha, fotos y contenido completo.
   - Agregar opcion visible para volver a la portada de la categoria activa.
   - Restablecer la seleccion de categoria al abandonar la vista completa.

6. **Integrar administracion**
   - Mantener el checkbox de nota importante en el formulario existente.
   - Al marcar o desmarcar una nota, actualizar inmediatamente la lista destacada de su categoria.
   - Persistir el cambio en `localStorage`.
   - Eliminar una destacada debe removerla del carrusel sin dejar indices invalidos.

7. **Verificar comportamiento y responsive**
   - Probar Politica y Policiaca con dos destacadas cada una.
   - Probar Economia, Cultura y Deporte sin destacadas y verificar el estado vacio.
   - Comprobar rotacion automatica aproximada de 3 minutos y rotacion manual.
   - Comprobar que el carrusel se pause durante foco/interaccion.
   - Comprobar que el carrusel de anuncios no se vea afectado.
   - Comprobar "Volver" desde una nota destacada y que regrese a la categoria correcta.
   - Revisar escritorio y movil sin desbordamiento ni solapamiento.
   - Ejecutar compilacion de produccion y revisar consola y diagnosticos.

## Criterios de aceptacion
- Solo aparecen notas importantes en el carrusel de la categoria activa.
- Las destacadas se agrupan por categoria.
- Mas de una destacada en la misma categoria rota automaticamente cada 3 minutos.
- Los botones manuales permiten navegar entre destacadas.
- Si no existen destacadas en la categoria se muestra el estado vacio definido.
- "Ver mas" conserva menu, anuncios y pie de pagina.
- "Volver" restaura la portada de la categoria desde donde se abrio la nota.
- Los cambios de una nota importante persisten entre visitas.
- El carrusel de anuncios permanece independiente.
- Toda interfaz visible permanece en espanol y la aplicacion sigue liviana sin nuevas dependencias.

## Persistencia y limites
- Reutilizar las claves existentes de `localStorage`.
- No crear autenticacion ni backend adicionales.
- No modificar el intervalo o la logica del carrusel de anuncios.
- No instalar librerias mientras no exista una necesidad aprobada.
