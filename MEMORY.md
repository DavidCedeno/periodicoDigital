# MEMORY.md - Periodico digital
memoria de proyecto entre sesiones. Maximo ~50 lineas: resume o elimina lo que ya no soporte.

## Estado actual
- la interfaz está enfocada solo para periodico digital.
- no se cuenta con informacion inicial para las notas asi que se usa placeholders para visualizar las secciones
- se usa la libreria react con instalacion minima requerida

## Decisiones (y por que)
- sin backend ni dependencias pesadas; la lectura es publica y el acceso de administracion es simulado
- las notas y anuncios se conservan entre visitas usando localStorage
- secciones definidas: menu principal, noticias importantes, noticias del dia, anuncios y pie de pagina
- notas y anuncios usan encabezado, sub-encabezado, contenido, autor, fecha e imagenes; las notas pueden marcarse como importantes
- el acceso simulado no es autenticacion segura y localStorage no sincroniza entre dispositivos
- credenciales de demo visibles: `editor@periodicodigital.example` / `redaccion-demo`; validación local, no es autenticación segura
- la sesión simulada vive en memoria y se pierde al recargar
- correo y enlaces sociales del pie son placeholders; sustituir por datos oficiales al recibirlos
- los anuncios se abren en una vista propia de pantalla completa bajo `/anuncios/:id`
- dependencias base instaladas con autorizacion: react 19.3.1, react-dom 19.3.1, vite 8.4.3 y @vitejs/plugin-react 6.3.1

## Aprendizajes y errores a evitar
- diseño responsive validado de 320 a 1280 px; usa breakpoint intermedio de 54rem y movil de 42rem
- el carrusel de anuncios pausa al recibir foco o puntero y respeta `prefers-reduced-motion`
- fotografías: JPEG/PNG/WEBP; máximo 3 por elemento, 1 MB por archivo y 2 MB totales; se redimensionan a 1280 px y se guardan como JPEG

## Proximos pasos
- seguir las fases definidas en specs/001-esqueleto-periodico/plan.md
- ejecutar las tareas de specs/001-esqueleto-periodico/tasks.md
- implementación inicial completada y verificada; mantener placeholders mientras no existan datos reales
- feature notas importantes: continuar con T017 en specs/002-notas-importantes/tasks.md
