Feature: primera version del periodico digital

## Meta
- obtener el esqueleto inicial del proyecto
- visualizar la interfaz usando la plantilla definida
- obtner una version inicial funcional, mantenible y escalable

## Alcance
- el usuario puede publicar, editar y eliminar notas periodisticas
- menu principal con las secciones: Politica, Policiaca, Economia, Cultura y Deporte
- una nota se compone por: encabezado, sub-encabezado, contenido de la nota, fecha y autor
- el usuario necesita un email y contraseña para iniciar sesion
- la seccion de notas importantes es mas grande y ocupa todo el ancho
- la seccion de noticias del dia, muestra solo las de la categoria seleccionada y comparte espacion con la seccion de auncios
- los anuncios comparten la estructure de la nota con la adicion de un checkbox para saber que es un anuncio y debe mostrarse en su seccion correspondiente
- la seccion de anuncios funciona como un carruse vertical donde los anuncios van pasando
- la seccion de pie de pagina muestra el correo oficial del periodico y sus redes sociales
- todas las notas y anuncios muestran solo el encabezado y la mitad del primer parrafo de la nota. con un boton para ver mas
- la opcion de ver mas de la nota abre la nota completa ocupando una nueva pagina, sin quitar la seccion de anuncios
- cuando un anuncio se selecciona, este se abre en una pagina nueva, separada de la principal, ocupando todo el espacio

## Datos
- no se cuenta con datos iniciales. utiliza placeholders para simular todas las secciones y funcionalidad descrita
- pregunta cualquier cosa que no este clara

## Criterio de aceptacion
- estructura del proyecto creada, folders y archivos requeridos
- interfaz de usuario con la implementacion de los requerimientos
- uso de placeholders para poder usar las funcionalidades definidas