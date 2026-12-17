Feature: Notas importantes

## Meta
- una nota tiene la propiedad "nota importante"
- si una nota es creada con el checkbox activo como "nota importante" aparece en la zona de featured articles 
- las notas se muestran en un banner que va rotando de forma automatica cada 3 minutos o si el usuario las rota manualmente con los botones de rotamiento
- crea un diseño moderno, facil de usar e intuitivo para el usuario

## Alcance
- cada seccion del periodico muestra una area resaltada para notas importantes de dicha seccion
- si hay mas de una nota importante estas rotan en un carrusel automatico cada 3 minutos o manualmente por el usuario
- la nota importante muestra el encabezado y un poco del contenido de la nota con la opcion de "ver mas"
- si el usuario da clic en "ver mas" abre la nota en toda el area de noticias importantes y del dia, solo se respeta el are del menu principal, anuncios y pie de pagina
- si la nota esta abierta. muestra las opciones para regresar a donde estaba

## Datos
- utiliza placeholders para simular varias notas al menos dos de las primeras dos secciones del periodico
- para donde no hay ejemplos muestra "sin notas importantes para mostrar"

## Criterio de aceptacion
- solo las notas importantes aparecen en la seccion de featured articles
- si hay mas de una de la misma seccion mostrar en carrusel
- si no hay notas mostrar "sin notas importantes para mostrar"
- no afectar ninguna de las otras areas de la pagina: menu principal, anuncios, notas del dia, pie de pagina
- al dar clic en "ver mas" la nota se muestra en pantalla completa, sin quitar los anuncios, el menu principal y el pie de pagina, lo demas si puede ser removido/ocultado
- mostrar opciones para regresar del modo vista completa de la nota importante