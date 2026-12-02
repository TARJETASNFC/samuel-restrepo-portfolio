# Samuel Restrepo — The Creative Experience

## 1. Identidad y atmósfera

Un portafolio de edición de video, diseño gráfico y dirección de arte que se siente como entrar a un estudio creativo privado. La escena inicial, la iluminación violeta y la interacción de interfaz de videojuego son parte de la identidad. La creatividad de los proyectos debe ocupar el primer plano; la interfaz actúa como marco y guía.

**Dirección visual:** corte urbano, editorial, cinematográfica, precisa y oscura. No convertir el sitio en una plantilla SaaS, un escaparate de efectos o una copia de una marca externa.

### Referencias (principios adaptados, no imitaciones)

- [Runway — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/runwayml/DESIGN.md): narrativa visual, imágenes protagonistas y composiciones editoriales de tamaños distintos.
- [Framer — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/framer/DESIGN.md): jerarquía expresiva, estructura limpia y detalles interactivos precisos.
- [ElevenLabs — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/elevenlabs/DESIGN.md): usar atmósfera y luz dirigida para dar profundidad sin llenar la interfaz de ornamentos.
- [PlayStation — DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/playstation/DESIGN.md): protagonismo de las piezas, navegación por capítulos y respuesta clara al seleccionar.

## 2. Color y superficies

| Token / función | Valor |
| --- | --- |
| Lienzo negro | `#050505` |
| Superficie suave | `#100A16` |
| Superficie de control | `#231031` |
| Selección | `#4C2070` |
| Texto principal | `#F5EFFB` |
| Texto secundario | `#B5A8C4` |
| Violeta de acción / LED | `#B363FF` |
| Violeta de realce | `#D18AFF` |

El violeta comunica interacción o énfasis. Los fondos se sienten continuos mediante la cuadrícula y luz ambiental existentes. No agregar filtros de color a las piezas ni modificar el degradado oficial del botón de Instagram.

## 3. Tipografía

- Anton para títulos principales y títulos de sección: fuerte, condensada, en mayúsculas, con interlineado cercano a 1.
- Helvetica con Arial como alternativa para párrafos, etiquetas y contenido; conservar legibilidad y contraste.
- Helvetica / Arial para navegación, etiquetas de acción y títulos de tarjetas.
- Helvetica también para numeración, metadatos y detalles de interfaz; numerales tabulares donde corresponda.
- Conservar el LED violeta individual al pasar el mouse por los títulos especificados, sin iluminar letras vecinas.

## 4. Composición

- Conservar las proporciones del estudio, las dos pantallas de la intro y el marco auténtico de escritorio. Jamás superponer dos marcos ni sustituir los originales aprobados.
- Organizar secciones amplias por capítulos y mantener el lienzo oscuro sin cortes grises. Una sola jerarquía visual dominante por capítulo.
- Los servicios y trabajos seleccionados forman un menú de estudio: selector de categorías, vista previa amplia de arte real y un panel de proyectos al abrir. La vista previa es distinta de la acción de abrir el proyecto, y siempre conserva su funcionalidad original.
- En móvil preservar el flujo vertical, la tira audiovisual horizontal y el tamaño de los controles. No mostrar el marco de estudio permanente en móvil.

## 5. Componentes y estados

- Botones y tarjetas angulares: esquinas cortadas de 9–14 px, no píldoras ni contenedores redondeados genéricos.
- Categorías de servicios: tres opciones numeradas, una única abierta, vista previa dinámica al pasar el mouse o enfocar, y etiqueta de acción clara. En la galería, botones anterior/siguiente permiten explorar las siete piezas sin abrirlas hasta elegir la acción correspondiente.
- Navegación: indicar la sección actual con un detalle violeta discreto y semántica accesible.
- Tarjetas de proyecto: el arte manda. Controles con foco visible; movimiento breve y una indicación clara de ampliación. Las aperturas deben mostrar los originales completos y los PDF según dispositivo.
- Conservar los enlaces reales, testimonios, animación del proceso de cinco pasos y canales de contacto existentes.

## 6. Interacción y accesibilidad

- Respuesta de control: 120–280 ms. Revelaciones: suaves y sin retrasar la lectura. Evitar que varias animaciones compitan por atención.
- La luz se reserva para el estado activo, enfoque o interacción. Ninguna animación de hover debe ser necesaria para usar la página.
- Mantener el sonido de clic aprobado; jamás reproducirlo mientras se desplaza o al mover el mouse.
- Conservar `prefers-reduced-motion`, gestión de foco y comportamiento con teclado. Las acciones deben funcionar con mouse y tacto.

## 7. Rendimiento y publicación

- Sitio estático, sin dependencias ni proceso de compilación nuevo. Usar CSS y JavaScript nativos.
- Reutilizar miniaturas WebP y JPG locales, carga diferida, videos comprimidos y originales solo al ampliar; no añadir activos pesados por motivos ornamentales.
- Las propuestas de diseño son experimentales hasta aprobación de Samuel. Antes de publicar: probar escritorio y móvil, interacción, rutas y no modificar contenido fuera del alcance.
