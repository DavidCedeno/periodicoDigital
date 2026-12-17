# Plan de implementacion: primera version del periodico digital

## Decisiones confirmadas
- La aplicacion sera publica para lectura y usara un acceso simulado para las acciones de administracion; no se conectara a un servicio de autenticacion.
- Las notas y los anuncios se conservaran entre visitas mediante `localStorage`.
- Las notas tendran una marca para indicar si son importantes y deben aparecer en la seccion principal.
- El formulario usara los campos encabezado y sub-encabezado, ademas de contenido, autor, fecha y fotos.
- La aplicacion se construira con React y Vite, manteniendo las dependencias al minimo. Consultar antes de instalar paquetes.
- Toda la interfaz visible estara en español y se usaran datos de ejemplo para poblar las secciones.

## Fases de trabajo

1. **Preparar la estructura**
	- Revisar las herramientas disponibles y crear la estructura minima del proyecto React con Vite.
	- Definir la organizacion de componentes y estilos, sin agregar dependencias no aprobadas.
	- Verificar que la aplicacion inicie correctamente en escritorio y movil.

2. **Definir datos y persistencia**
	- Modelar notas y anuncios con encabezado, sub-encabezado, contenido, autor, fecha e imagenes.
	- Diferenciar los anuncios con una marca propia y las notas principales con una marca de importancia.
	- Cargar contenido placeholder cuando no exista informacion guardada y persistir los cambios en `localStorage`.

3. **Construir la portada del periodico**
	- Crear el menu con Politica, Policiaca, Economia, Cultura y Deporte.
	- Mostrar las notas importantes en un banner que ocupe todo el ancho.
	- Mostrar noticias del dia filtradas por la categoria seleccionada.
	- Presentar los anuncios en una columna lateral con comportamiento de carrusel vertical.
	- Incorporar el pie de pagina con el correo oficial y enlaces a redes sociales de ejemplo.

4. **Implementar lectura de contenido**
	- Mostrar en cada elemento el encabezado y una vista previa del primer parrafo.
	- Agregar la accion para abrir la nota completa en una vista propia, conservando visible la seccion de anuncios.
	- Abrir cada anuncio en una vista separada que use todo el espacio disponible.

5. **Implementar acceso y administracion**
	- Crear un formulario de acceso simulado con correo y contrasena para habilitar las acciones de administracion.
	- Permitir crear, editar y eliminar notas y anuncios.
	- Incluir controles para marcar una nota como importante y un anuncio como anuncio.
	- Permitir cargar y visualizar fotos en las notas, sin agregar dependencias sin aprobacion.

6. **Verificar criterios de aceptacion**
	- Comprobar la navegacion por categorias, las vistas de detalle, el carrusel y las acciones de administracion.
	- Confirmar que los cambios sobrevivan a una recarga mediante `localStorage`.
	- Revisar la interfaz en escritorio y movil, y que todo el texto visible este en espanol.
	- Verificar que el proyecto tenga una estructura clara y que la aplicacion pueda iniciarse correctamente.

## Limites y consideraciones
- El acceso simulado no proporciona seguridad real; no hay backend ni autenticacion de produccion.
- `localStorage` es almacenamiento local del navegador y no sincroniza informacion entre dispositivos o usuarios.
- La instalacion de Vite o de cualquier otro paquete se consultara antes de ejecutarse, de acuerdo con las instrucciones del proyecto.
