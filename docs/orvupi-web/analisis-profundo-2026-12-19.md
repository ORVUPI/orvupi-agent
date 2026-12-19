# Análisis profundo de orvupi.com — 19 de diciembre de 2026

Revisión de las herramientas en esta rama. No se ha publicado nada en orvupi.com. El pull request sigue en borrador.

El encargo pedía 500 mejoras distintas. Esta pasada deja **86 puntos comprobados**. No se rellenan los demás con frases repetidas: un punto solo entra si se vio en la interfaz, en el código o en una captura.

Capturas: `docs/orvupi-web/capturas/profundo/`. Hay vistas de escritorio, tableta vertical (768×1024), tableta horizontal (1024×768) y móvil.

## IA y ARQIVEN fuera del chat

El encargo pide que, de momento, IA y ARQIVEN solo se vean dentro de `/arqiven/` y sus páginas de idioma. El menú principal del sitio puede seguir enlazando a ARQIVEN.

| N | Herramienta | Qué se retiró | Estado |
| --- | --- | --- | --- |
| 1 | Work | Botón ARQIVEN de la barra superior | Aplicada |
| 2 | Work | Entrada ARQIVEN del menú lateral | Aplicada |
| 3 | Work | Orden «Abrir ARQIVEN» de la paleta | Aplicada |
| 4 | Work | Panel lateral de IA en el inicio | Aplicada |
| 5 | Work | Botón ARQIVEN del documento, también en móvil | Aplicada |
| 6 | Work | Panel de IA dentro del documento | Aplicada |
| 7 | Studio | Pestaña de ayuda del chat en la barra inferior | Aplicada |
| 8 | Studio | Entrada del chat en el rail de escritorio | Aplicada |
| 9 | Studio | `#/ia` abre el inicio y no el chat | Aplicada |
| 10 | Studio | Acceso «Textos rápidos» del editor | Aplicada |
| 11 | Studio | «IA opcional» dentro de Apps | Aplicada |
| 12 | Studio | Pastilla «Textos rápidos» de la selección | Aplicada |
| 13 | Studio | Tarjeta «Generar mi propia imagen» y «Generar mi propio elemento» | Aplicada |
| 14 | Studio | Dream Lab ya no ofrece diseñar con el chat | Aplicada |
| 15 | Studio | Preferencias ya no tienen «Personalización de la IA» | Aplicada |
| 16 | Studio | «Te ayudamos» ya no envía la pregunta al chat | Aplicada |
| 17 | Studio | El acceso «Catálogo» de Mis diseños abre el catálogo | Aplicada |
| 18 | Sonar | Botón IA de la cabecera de Mercados | Aplicada |
| 19 | Sonar | El filtro de categoría ya no se llama solo «IA» | Aplicada |
| 20 | Academy | El menú y el pie de Academy ya no listan ARQIVEN | Aplicada |
| 21 | Sitio | El menú principal sigue enlazando a ARQIVEN | Aplicada |

La categoría de mercado sigue existiendo. En español el filtro dice «Inteligencia artificial», que es el nombre de esa categoría en CoinGecko, no un asistente.

## Contraste y barras

| N | Herramienta | Mejora | Estado |
| --- | --- | --- | --- |
| 22 | Work | Botones, chips e iconos de la barra dejan de ser texto claro sobre blanco | Aplicada |
| 23 | Work | El filtro «Modificado» del móvil sigue en una fila desplazable, con el botón de más visible | Parcial |
| 24 | Work | Nombre y menús de la hoja se leen sobre la barra blanca | Aplicada |
| 25 | Work | Al pasar el documento a ancho estrecho se cierra el cajón de pestañas | Aplicada |
| 26 | Sonar | Nombres y tickers de la tabla pasan a texto claro | Aplicada |
| 27 | Sonar | Buscar e idioma de la cabecera vuelven a leerse sobre la barra crema | Aplicada |
| 28 | Studio | La cabecera de escritorio pasa al fondo `#0d1628` | Aplicada |
| 29 | Studio | «Crear» del rail deja de ser gris oscuro sobre el rail oscuro | Aplicada |
| 30 | Studio | El logotipo del rail ya no lleva un recuadro crema | Aplicada |
| 31 | Studio | En el editor estrecho, la barra inferior deja hueco al botón + | Aplicada |
| 32 | Academy | El texto del artículo destacado se lee sobre un degradado oscuro | Aplicada |
| 33 | Academy | Tarjetas y campos usan fondo oscuro y texto claro | Aplicada |
| 34 | Verify | En tableta, la tabla de pools deja ver Par, Red, USD y 24h | Aplicada |
| 35 | Studio | En el editor de escritorio, la pastilla queda debajo del título | Aplicada |
| 36 | Studio | En 1280 px, «Presentación» e «Impresión» se leen enteras | Aplicada |
| 37 | Work | En la hoja móvil, el nombre «Nueva hoja» se lee entero | Aplicada |
| 38 | Sonar | En tableta y móvil, la tabla de ranking muestra barra y marca de desplazamiento | Aplicada |

## Lo que se abrió y se usó

| N | Prueba | Resultado | Estado |
| --- | --- | --- | --- |
| 39 | Studio, abrir plantilla y «Personalizar esta plantilla» | El editor abre en `#/editor` | Aplicada |
| 40 | Studio, editor en 1440, 1280, 1024, 768, 390 y 375 | Sin scroll horizontal de página | Aplicada |
| 41 | Studio, editor estrecho | Archivo, deshacer, descarga y compartir caben en la barra superior | Aplicada |
| 42 | Work, nuevo documento y escribir «Nota de revisión ORVUPI» | El texto queda en el documento | Aplicada |
| 43 | Work, documento en 1440, 1024, 768 y 390 | Sin scroll horizontal de página | Aplicada |
| 44 | Work, nueva hoja | La cuadrícula, A1 y la barra de fórmula se ven | Aplicada |
| 45 | Work, hoja en móvil | A1, fórmula, Hoja 1 y Añadir hoja caben | Aplicada |
| 46 | Sonar Mercados | El ranking carga nombres, precios y variaciones reales | Aplicada |
| 47 | Verify | El gráfico de Bitcoin y los pools cargan con fuente y hora | Aplicada |
| 48 | Academy, portada en tableta | Título, destacado y accesos se leen | Aplicada |
| 49 | ARQIVEN, portada en tableta | El chat, Adjuntar y Herramientas caben | Aplicada |
| 50 | Inicio de Work, Studio, Sonar, Verify, Academy y ARQIVEN | Sin IA ni ARQIVEN dentro de la herramienta, salvo el menú principal y el propio chat | Aplicada |

## Cierre de la pasada del 19 de diciembre

| N | Dónde | Qué se comprobó | Estado |
| --- | --- | --- | --- |
| 51 | Studio editor | La pastilla queda fuera del título seleccionado en escritorio. En tableta y móvil el editor estrecho no muestra esa pastilla y el texto se lee entero | Aplicada |
| 52 | Studio inicio | A 1280 px, «Presentación» e «Impresión» caben en una línea | Aplicada |
| 53 | Work hoja | En 390 px el campo muestra «Nueva hoja» entero | Aplicada |
| 54 | Verify tableta | A 768 px la columna USD de pools se ve, con importes reales | Aplicada |
| 55 | Sonar | En tableta y móvil la tabla de ranking tiene barra fucsia y marca de desplazamiento | Aplicada |
| 56 | Work hoja | En 1440, 768 y 390: A1=10, A2=15, `=SUMA(A1:A2)` da 25, Moneda muestra `25,00 €` y el filtro `25` oculta la fila que no coincide | Aplicada |
| 57 | Work | En 1440, 768 y 390 abren presentación, formulario, dibujo y nota. Un PDF de prueba muestra «ORVUPI PDF» | Aplicada |
| 58 | Studio | En 1440, 768 y 390: cambia fuente, tamaño y color, duplicar añade una capa, deshacer la quita y la descarga PNG sale sin error de consola | Aplicada |
| 59 | Academy | La práctica «Compara fichas fechadas» y el laboratorio abren en 1440, 768 y 390, sin desborde | Aplicada |
| 60 | ARQIVEN | Al cortar la red, el chat responde «El modelo de terceros no se ha preparado.» y se leen «Hola», Copiar y Editar | Aplicada |
| 61 | Sonar | En 1440, 768 y 390 abren la ficha de Bitcoin con precio real, Favoritos, Cartera y Calendario. Favoritos vacío dice «Esta lista está vacía.» | Aplicada |
| 62 | Verify | En 1440, 768 y 390 una dirección no válida muestra «Esta dirección no es válida»; USDC abre la lectura con el resumen legible | Aplicada |
| 63 | Comunidad, memes, tablero, token | En 1440, 768 y 390 no hay desborde horizontal de página | Aplicada |
| 64 | Idiomas | Studio, Work y Sonar en EN, PT, JA y KO no muestran ARQIVEN dentro de la herramienta. Academy sigue en español y tampoco muestra ARQIVEN | Aplicada |

El fondo de catálogo de Studio se pinta en un canvas, porque la política de imágenes bloqueaba el data URL y el dibujo no llegaba a verse. La lectura de Verify y los enlaces de la ficha de Sonar pasan a fondo oscuro y texto claro.

## Otras mejoras ya aplicadas en esta rama

| N | Mejora | Estado |
| --- | --- | --- |
| 65 | Work usa fondo `#121a28` y barra `#0d1628` | Aplicada |
| 66 | El documento, la hoja y la diapositiva siguen en papel claro | Aplicada |
| 67 | Sonar Mercados usa la misma paleta oscura | Aplicada |
| 68 | Subida en verde `#16c784` y bajada en rojo `#ea3943` | Aplicada |
| 69 | Academy usa fondo `#121a28` y acento fucsia | Aplicada |
| 70 | ARQIVEN usa el pulpo empresarial | Aplicada |
| 71 | El botón «Magia» del editor pasa a llamarse «Sombra», porque solo activa la sombra del texto | Aplicada |
| 72 | Las pruebas de Studio ya no exigen el chat `#/ia` | Aplicada |
| 73 | Las pruebas de Work ya no exigen el botón ARQIVEN | Aplicada |
| 74 | La prueba móvil de Work mide el botón de ajustes, que sigue en la barra | Aplicada |
| 75 | Academy se regeneró sin el enlace ARQIVEN de su propio menú | Aplicada |
| 76 | Las páginas de idioma se regeneraron con el proceso del repositorio | Aplicada |
| 77 | El catálogo de Sonar no inventa precios: las cifras salen de la consulta | Aplicada |
| 78 | Verify muestra velas verdes y rojas, no velas rosas | Aplicada |
| 79 | El aviso de noticias de Sonar sigue diciendo que las noticias no se publican aquí | Aplicada |
| 80 | El contacto visible sigue siendo orvupi.hq@gmail.com | Aplicada |
| 81 | No se ha desplegado orvupi.com | Aplicada |
| 82 | El pull request se mantiene en borrador | Aplicada |
| 83 | Studio no muestra el robot de STUBX | Aplicada |
| 84 | La portada conserva el saludo en bucle, mudo y sin controles | Aplicada |
| 85 | El rail de Studio en 1280×800 deja ver Catálogo, Inicio, Mis diseños, Marca, Apps, Impresión y Más | Aplicada |
| 86 | El editor de Studio en tableta vertical muestra la pieza y las acciones Texto, Fotos, Subir, Elementos, Fondo y Capas | Aplicada |
