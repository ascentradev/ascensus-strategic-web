# Ascentrategic — Guía de estilo
> Negro profundo con acento dorado. Títulos editoriales en serif, interfaz y texto en sans limpia.

**Tema:** oscuro

Esta guía describe el estado actual del sitio, extraído de `src/styles/*.css`, `src/pages/`, `src/components/` y las páginas legales en `public/`.

Ascentrategic vive en un negro profundo y cálido (#0A0A0A), con una textura de ruido casi imperceptible y una retícula fina en el hero, como el papel de una carta privada vista de noche. El hero es editorial y sobrio: un titular en Playfair Display de hasta 70px, todo en el mismo color, y en Inicio un toro dorado facetado como único elemento gráfico. El dorado (#C6AA4C) es el único color de acento: marca eyebrows, el botón primario, la página activa, numerales y años, y nunca se usa como fondo de sección. Los títulos van en blanco cálido (#F5F3EF) y el texto de apoyo en gris (#a1a4a5), lo que da una lectura tranquila y discreta, propia de banca privada. Los botones y badges son pastillas, los modales tienen esquinas de 4px, y las capas se separan con bordes finos en vez de sombras; los únicos brillos son dorados y suaves: el botón de navegación, la barra de progreso, la línea del proceso y los puntos activos. El movimiento es contenido: el contenido aparece con un fundido y un desplazamiento corto al hacer scroll (0.7s), los pasos del proceso se encienden en secuencia y los hovers duran entre 0.25s y 0.4s.

## Tokens — Colores
| Nombre | Valor | Token | Rol |
|---|---|---|---|
| Negro base | `#0A0A0A` | `--bg` | Fondo de página |
| Negro suave | `#121212` | `--bg-soft` | Hover de tarjetas de servicio |
| Azul grafito | `#181C24` | `--bg-elev` | Modales y superficies elevadas |
| Dorado | `#C6AA4C` | `--gold` | Acento principal: eyebrows, botón primario, línea de página activa, números |
| Dorado suave | `#B09840` | `--gold-soft` | Degradados y acentos secundarios |
| Dorado tenue | `rgba(198,170,76,.55)` | `--gold-dim` | Bordes en hover y acentos de baja intensidad |
| Resplandor dorado | `rgba(198,170,76,.12)` | `--gold-glow` | Resplandor de hover del botón de nav |
| Línea dorada | `rgba(198,170,76,.18)` | `--line` | Bordes de modal, botón ghost y badges |
| Línea suave | `rgba(255,255,255,.06)` | `--line-soft` | Separadores entre filas |
| Texto | `#F5F3EF` | `--text` | Títulos, etiquetas y texto principal |
| Blanco de interfaz | `#f0f0f0` | `--text-ui` | Enlaces de navegación, botón ghost, encabezados del pie |
| Gris de apoyo | `#a1a4a5` | `--text-support` | Subtítulos, cuerpo de tarjetas, biografía, datos y etiquetas de cifras, texto de apoyo y pie, valores de tablas legales, etiquetas de formulario |
| Texto secundario | `#A8A090` | `--text-dim` | Solo en elementos que aún no migran a `#a1a4a5` |
| Texto atenuado | `#6E6960` | `--text-mute` | Ícono de cierre del modal |
| Rojo de error | `#e07070` | `--error` | Mensaje de error del formulario (único rojo permitido) |

## Tokens — Tipografía

### Playfair Display — Títulos editoriales · `--serif`
- **Sustituto:** Times New Roman, serif
- **Pesos:** 400
- **Tamaños:** 20px, 22px, 28px, 32px, 44px, 54px, 60px, 70px
- **Interlineado:** 1.0, 1.2
- **Tracking:** -0.01em (-0.02em en cifras)
- **Rol:** Títulos de hero, secciones, cierre, tarjetas, pasos, pilares, cifras y nombre del socio.

### Cormorant Garamond — Numerales en itálica · `--accent`
- **Sustituto:** Times New Roman, serif
- **Pesos:** 400 (itálica); 500 en numerales y años
- **Tamaños:** 28px en numerales y años de la línea de tiempo
- **Interlineado:** 1.2
- **Rol:** Numerales de pilar y paso, y años de la línea de tiempo.

### Inter — Interfaz y texto · `--sans`
- **Sustituto:** system-ui, -apple-system, sans-serif
- **Pesos:** 400, 500
- **Tamaños:** 12px, 14px, 16px, 18px
- **Interlineado:** 1.6
- **Tracking:** 0 (0.28em en eyebrows en mayúsculas)
- **Rol:** Navegación, botones, eyebrows, texto de cuerpo, pie, formularios y páginas legales.

Las tres se cargan desde Google Fonts en `index.html`. Montserrat ya no se usa.

### Escala tipográfica

| Rol | Familia | Peso | Tamaño | Interlineado | Tracking | Token |
|---|---|---|---|---|---|---|
| caption | Inter | 500 | 12px | — | 0 | `--fs-caption` |
| body-sm | Inter | 400 | 14px | 1.6 | 0 | `--fs-body-sm` |
| body | Inter | 400 | 16px | 1.6 | 0 | `--fs-body` |
| lead | Inter | 400 | 18px | 1.6 | 0 | `--fs-lead` |
| subheading | Playfair Display | 400 | 20–22px | 1.2 | -0.01em | `--fs-subheading` (22px), `--fs-subheading-sm` (20px) |
| heading | Playfair Display | 400 | 28–44px | 1.2 | -0.01em | `--fs-heading` (clamp 28–44px), `--fs-heading-sm` (28px) |
| heading-lg | Playfair Display | 400 | 32–54px | 1.2 | -0.01em | `--fs-heading-lg` (clamp 32–54px), `--fs-feature` (32px) |
| display | Playfair Display | 400 | 36–70px | 1.0 | -0.01em | `--fs-display` (clamp 40–70px), `--fs-metric` (clamp 40–60px), `--fs-metric-sm` (clamp 36–52px) |
| brand | Playfair Display | 400 | 26px | — | 0.02em | `--fs-brand` |
| quote | Cormorant Garamond itálica | 400 | 19–27px | 1.6 | 0 | `--fs-quote` |

### Aplicación por elemento

| Elemento | Token |
|---|---|
| Titular del hero (`.hero h1`) | `--fs-display` |
| Títulos de sección (`.section-title`) | `--fs-heading` |
| Título de cierre (`.final-cta h2`) | `--fs-heading-lg` |
| Títulos de tarjeta de servicio (`.service h3`) | `--fs-subheading` |
| Títulos de línea de tiempo (`.tl-title`) | `--fs-subheading` |
| Títulos de paso y pilar (`.step h4`, `.pillar h4`) | `--fs-subheading-sm` |
| Nombre del socio (`.socio-nombre`) | `--fs-feature` |
| Cifras (`.metric-value`) | `--fs-metric` |
| Cifra de perfil (`.profile-return`, Servicios) | `--fs-metric-sm` |
| Marca del pie (`.footer-brand`) | `--fs-brand` |
| Cita de Filosofía (`blockquote`) | `--fs-quote` |
| Numerales de pilar, años de línea de tiempo (peso 500) | `--fs-heading-sm` |
| Numerales de paso (`.step-dot`, peso 500) | `--fs-heading-sm` |
| Subtítulo del hero (`.hero p`) | `--fs-lead` |
| Subtítulos de sección (`.section-sub`) y cierre (`.final-cta p`) | `--fs-lead` |
| Cuerpo de tarjetas, pasos, pilares, biografía, mensajes | `--fs-body` |
| Descripciones de línea de tiempo (`.tl-desc`) | `--fs-body` |
| Párrafos de páginas legales | `--fs-body` |
| Eyebrow y section-tag | `--fs-body-sm` |
| Enlaces de navegación | `--fs-body-sm` |
| Botones y botón de nav | `--fs-body-sm` |
| Etiquetas de formulario, cifras y datos | `--fs-body-sm` |
| Encabezados del pie (`.footer-col h5`) | `--fs-body-sm` |
| Texto de apoyo, pie, mensajes de estado | `--fs-body-sm` |
| Badges ("Próximamente", "Patrimonio mín.") | `--fs-caption` |

**Reglas de la escala**

- Mayúsculas solo en `.eyebrow`, `.section-tag` y `.modal-eyebrow`. Excepción permitida: los títulos de sección (`h2`) de las páginas legales (Aviso legal, Privacidad y Cumplimiento). Todas las demás etiquetas van en minúsculas normales, con tamaño mínimo de 12px y sin tracking.
- Interlineado: 1.0 solo en el hero y las cifras; 1.2 en títulos; 1.6 en todo el texto de Inter.
- Pesos: 400 para texto y títulos; 500 para botones, encabezados del pie y badges.

## Tokens — Espaciado y formas

**Unidad base:** 4px

**Densidad:** amplia

### Escala de espaciado

| Nombre | Valor | Token |
|---|---|---|
| 2 | 2px | `--space-2` (medio paso, solo detalles) |
| 4 | 4px | `--space-4` |
| 8 | 8px | `--space-8` |
| 12 | 12px | `--space-12` |
| 16 | 16px | `--space-16` |
| 20 | 20px | `--space-20` |
| 24 | 24px | `--space-24` |
| 28 | 28px | `--space-28` |
| 32 | 32px | `--space-32` |
| 36 | 36px | `--space-36` |
| 40 | 40px | `--space-40` |
| 44 | 44px | `--space-44` |
| 48 | 48px | `--space-48` |
| 52 | 52px | `--space-52` |
| 56 | 56px | `--space-56` |
| 64 | 64px | `--space-64` |
| 72 | 72px | `--space-72` |
| 80 | 80px | `--space-80` |
| 88 | 88px | `--space-88` |
| 100 | 100px | `--space-100` |
| 120 | 120px | `--space-120` |
| 140 | 140px | `--space-140` |
| 180 | 180px | `--space-180` |

Todos los espacios son múltiplos de 4. Dos excepciones permitidas:

- **Medio paso de 2px:** solo para detalles muy pequeños, como el relleno vertical de los badges y el ajuste del numeral de los pilares.
- **1px entre tarjetas:** el `gap` de 1px de las cuadrículas (servicios, alianzas, valores) dibuja la línea que separa las tarjetas. Funciona como borde, no como espacio.

### Radios

| Elemento | Valor | Token |
|---|---|---|
| Botones, botón de nav, badges y pastillas | 999px | `--radius-pill` |
| Modales | 4px | `--radius-md` |
| Campos de formulario, foto del socio, elementos pequeños | 2px | `--radius-sm` |
| Puntos de línea de tiempo y círculos de pasos | 50% | `--radius-full` |

### Sombras

| Nombre | Valor | Token |
|---|---|---|
| Brillo de barra de progreso y línea del proceso | `0 0 10px var(--gold-dim)` | `--shadow-progress` |
| Brillo del punto de scroll | `0 0 12px var(--gold-dim), 0 0 24px rgba(198,170,76,.2)` | `--shadow-scroll-dot` |
| Brillo del punto de línea de tiempo | `0 0 16px var(--gold-glow)` | `--shadow-timeline` |
| Brillo del paso activo | `0 0 22px var(--gold-glow)` | `--shadow-step` |
| Brillo del botón de nav en hover | `0 0 24px var(--gold-glow)` | `--shadow-nav` |

### Layout

- **Ancho máximo de página:** 1240px (`--maxw`)
- **Margen lateral:** 40px (24px en celular)
- **Espacio entre secciones:** 120px (140px en hero y cierre)
- **Relleno de tarjeta:** 44px × 36px
- **Espacio entre elementos:** 24px

**Movimiento:** `--ease: cubic-bezier(.25,.1,.25,1)` y `--ease-out: cubic-bezier(0,0,.2,1)`. Transiciones típicas de 0.25s a 0.4s.

## Componentes

### Botón primario
**Rol:** Acción principal: "Conversemos", "Enviar consulta".

`.btn-primary`. Fondo `--gold`, texto `--bg`, borde de 1px dorado, esquinas `--radius-pill`, relleno `--space-12` × `--space-16`, Inter `--fs-body-sm` peso 500, sin mayúsculas. En hover queda transparente, con texto y borde dorados. Transición de 0.3s.

### Botón ghost
**Rol:** Acción secundaria junto al botón primario: "Conocer servicios".

`.btn-ghost`. Fondo transparente, borde de 1px `--line`, texto `--text-ui`, esquinas `--radius-pill`, relleno `--space-12` × `--space-16`, Inter `--fs-body-sm` peso 500. En hover el texto y el borde pasan a dorado.

### Botón de navegación
**Rol:** Llamado a la acción fijo en la barra superior: "Conversemos".

`.nav-cta`. Fondo `--gold`, texto `--bg`, esquinas `--radius-pill`, relleno `--space-12` × `--space-32`, Inter `--fs-body-sm` peso 500, mayúsculas y minúsculas normales, sin tracking. En hover queda transparente con texto dorado y aplica `--shadow-nav`.

### Enlaces de navegación
**Rol:** Menú principal: Inicio, Servicios, Quiénes Somos.

`.nav-links a`. Inter `--fs-body-sm` peso 400, color `--text-ui`, relleno vertical `--space-8`. En hover y en la página activa el texto pasa a dorado; solo la página activa muestra la línea dorada inferior.

### Eyebrow
**Rol:** Etiqueta dorada encima del título principal de cada página.

`.eyebrow`. Inter `--fs-body-sm`, mayúsculas, tracking `.28em`, color `--gold`, separación interna `--space-12`, margen inferior `--space-28`. Sin rombo.

### Section-tag
**Rol:** Etiqueta dorada encima de cada título de sección.

`.section-tag`. Mismo estilo que el eyebrow (Inter `--fs-body-sm`, mayúsculas, tracking `.28em`, `--gold`, separación `--space-12`), con margen inferior `--space-16`.

### Hero
**Rol:** Apertura de cada página, con el titular principal.

`.hero` en Inicio y `.subhero` en Servicios y Quiénes Somos. Titular en Playfair 400 `--fs-display`, interlineado 1.0, todo en el mismo color, sin palabras destacadas. Subtítulo en Inter `--fs-lead`, color `--text-support`, interlineado 1.6. Fondo con retícula fina; en Inicio, el toro dorado a la derecha.

### Subtítulo de sección
**Rol:** Texto de apoyo opcional debajo del título de sección. No todas las secciones lo llevan.

`.section-sub`. Inter `--fs-lead`, color `--text-support`, interlineado 1.6. Va debajo del título, alineado a la izquierda, con `--space-24` de separación. El encabezado de sección (`.section-head`: section-tag, título y subtítulo) va en una sola columna. El título tiene un ancho máximo de 600px y el subtítulo de 800px, más ancho que el título, como en la referencia. El encabezado deja `--space-72` antes del contenido.

### Tarjeta de servicio
**Rol:** Cada servicio del portafolio en la cuadrícula de Servicios.

`.service`. Fondo `--bg`, relleno `--space-44` × `--space-36`. Ícono de línea de Lucide (32px, trazo 1.5, margen inferior `--space-24`), sin número ni categoría; título (`h3`) en Playfair `--fs-subheading`, siempre en `--text`. El ícono va en `--text-dim` y en hover pasa a `--text`, igual que en Alianzas; cuerpo en Inter `--fs-body`, color `--text-support`. En hover el fondo cambia a `--bg-soft` y aparece una línea dorada inferior. Las tarjetas se separan con 1px de `gap`, que dibuja la línea entre ellas.

### Lista de diferenciadores
**Rol:** Los 9 diferenciadores de la firma en Inicio.

`.dif-grid` + `.dif-item`. Cuadrícula de 3 columnas en escritorio (3 filas × 3 columnas), 2 en tableta y 1 en celular, sin cajas, bordes ni fondos, al estilo de la referencia. Separación entre columnas `--space-48` y entre filas `--space-72` (`--space-48` en celular). Cada punto lleva un ícono de línea de Lucide (`.dif-icon`, 32px, trazo 1.5) del mismo color que el título (`--text`), con margen inferior `--space-16`; título (`h3`) en Playfair `--fs-subheading-sm`, color `--text`, margen inferior `--space-8`; texto en Inter `--fs-body`, color `--text-support`, interlineado 1.6. Íconos: tendencia al alza (`trending-up`), escudo (`shield-check`), velas (`chart-candlestick`), casa (`house`), balanza (`scale`), recibo (`receipt`), chip (`cpu`), maletín (`briefcase`) y globo (`globe`). En Alianzas y en Servicios los íconos van en `--text-dim` y pasan a `--text` en hover; el título siempre va en `--text`. El encabezado es igual al de las demás secciones.

### Pilar
**Rol:** Cada valor de la filosofía de la firma.

`.pillar`. Fila con separación `--space-24` y relleno vertical `--space-28`, separada por un borde `--line-soft`. Numeral romano (`.pillar-num`) en Cormorant itálica dorada `--fs-heading-sm`, peso 500; título (`h4`) en Playfair `--fs-subheading-sm`; texto en Inter `--fs-body`, color `--text-support`.

### Paso de proceso
**Rol:** Cada etapa del método de trabajo (Diagnóstico, Estrategia, Implementación, Seguimiento).

`.step`. Relleno `--space-72` × `--space-28` × `--space-40`, centrado. Círculo (`.step-dot`, esquinas `--radius-full`) con numeral romano en Cormorant itálica `--fs-heading-sm`, peso 500, gris cálido; dorado con `--shadow-step` cuando el paso está activo. Título (`h4`) en Playfair `--fs-subheading-sm`; texto en Inter `--fs-body`, color `--text-support`. Los pasos se unen con una línea dorada con `--shadow-progress`.

### Línea de tiempo
**Rol:** Hitos de la trayectoria en Quiénes Somos.

`.timeline`. Año (`.tl-year`) en Cormorant itálica dorada `--fs-heading-sm`, peso 500; título (`.tl-title`) en Playfair `--fs-subheading`; descripción (`.tl-desc`) en Inter `--fs-body`, color `--text-support`. Cada hito tiene un punto dorado (`--radius-full`) que brilla con `--shadow-timeline` al aparecer.

### Alianzas
**Rol:** Instituciones aliadas en Servicios.

`.alianza`. Logo, nombre en Playfair `--fs-subheading-sm` (`.alianza h4`) y descripción en Inter. Las cifras y datos van en badges (`.alianza-badge`) en Inter `--fs-caption`, dentro de una pastilla (`--radius-pill`) con borde `--line`: una pastilla por tema, sin puntos separadores. Cuadrícula de 4 columnas en escritorio (8 tarjetas en 2 filas), 2 en tableta y 1 en celular. Las pastillas van juntas en un grupo (`.alianza-badges`) en fila, alineadas a la izquierda, con separación `--space-8` entre ellas (horizontal y vertical). Cada pastilla mide lo que su texto; si no caben en una línea, pasan completas a la siguiente, sin cortar el texto. El grupo va al pie de la tarjeta, así las pastillas de una misma fila de tarjetas quedan alineadas abajo.

**Logos e íconos.** Aliado con marca: logo oficial (PNG o SVG con fondo transparente) guardado en `public/logos/`, en el espacio del logo (48px de alto; el logo mide máximo 40px de alto y 160px de ancho). Siempre en gris, y en blanco al pasar el mouse. Aliado sin marca propia (Plataformas Internacionales, Red de Real Estate, Abogados Aliados): ícono de línea de la librería Lucide, de 32px y trazo 1.5 (igual que las flechas del sitio), en `--text-dim` y `--text` en hover. Íconos: globo (`globe`), casa (`house`) y balanza (`scale`). No se dibujan íconos a mano.

**Excepción permitida: Masterzon.** Su único logo oficial es un ícono relleno (cuadro con "Mz") y con el filtro gris se vuelve un bloque liso. Se muestra solo sin color (`grayscale`, clase `.logo-solid`), en gris oscuro y más claro en hover. Si Masterzon entrega una versión blanca o de líneas, se usa la regla general.

### Cifras
**Rol:** Datos clave de la firma en Inicio ($150M+, 25 años…).

`.metrics`. Valor (`.metric-value`) en Playfair dorado `--fs-metric`, tracking -0.02em, margen inferior `--space-16`. Etiqueta (`.metric-label`) en Inter `--fs-body-sm`, color `--text-support`, sin mayúsculas.

**Formato de montos:** Montos siempre con el signo $ y coma para los miles ($10,000). Cantidades grandes en texto: '$150 millones'. En cifras destacadas: '$150M+', sin espacio. El signo + va después del número (160+ mercados, 49+ países).

### Sección de socio
**Rol:** Presentación del socio principal en Inicio.

`.socio-section`. Nombre (`.socio-nombre`) en Playfair `--fs-feature`; cargo (`.socio-titulo`) en Inter `--fs-body-sm`, color `--text-support`, margen inferior `--space-8`; biografía en Inter `--fs-body`, color `--text-support`. Foto con esquinas `--radius-sm`.

### Tarjeta de equipo
**Rol:** Cada integrante del equipo en Quiénes Somos.

No es un diseño nuevo: reutiliza la caja de Alianzas (2 columnas, líneas de 1px, relleno `--space-44` × `--space-36`), el círculo de Paso de proceso en su estado dorado para las iniciales, los textos de Sección de socio (cargo, nombre `--fs-feature`, biografía) y los badges de Alianzas para las etiquetas. Encabezado igual al de las demás secciones.

### Pie de página
**Rol:** Datos de contacto y enlaces legales al final de cada página.

`Footer.tsx`. Marca en Playfair `--fs-brand`. Columnas "Correo", "Teléfonos" y "Oficina": encabezado (`h5`) en Inter `--fs-body-sm` peso 500, color `--text-ui`; etiqueta (`.label`: "General", "Director", "Principal", "Línea Premium", "Horario") en Inter `--fs-body-sm`, color `--text`, margen inferior `--space-4`; dato en Inter `--fs-body-sm`, color `--text-support`, con hover dorado si es enlace.

### Modal
**Rol:** Formulario de contacto que abre "Conversemos".

`.modal-box`. Fondo `--bg-elev`, borde de 1px `--line`, esquinas `--radius-md`, relleno `--space-52` × `--space-48`, ancho máximo 520px. Eyebrow en Inter `--fs-body-sm` mayúsculas dorado; título en Playfair `--fs-heading-sm`; etiquetas en Inter `--fs-body-sm`, color `--text-support`; campos con relleno `--space-16` y esquinas `--radius-sm`; mensajes de error en Inter `--fs-body-sm`, color `--error`.

### Páginas legales
**Rol:** Aviso legal, Privacidad y Cumplimiento.

`aviso-legal.html`, `privacidad.html`, `cumplimiento.html`. HTML estático aparte, con sus propias variables. Párrafos en Inter `--fs-body`, color `--text-support`, interlineado 1.6. Encabezado de sección (`h2`) en mayúsculas dorado `--fs-caption`, excepción permitida a la regla de mayúsculas. Las tablas siguen el patrón etiqueta/valor del pie: primera columna en `--text`, segunda en `--text-support`.

## Hacer y no hacer

### Hacer
- Usar `--bg` (#0A0A0A) como fondo de página. El sitio nunca usa fondos blancos ni grises claros.
- Usar `--gold` solo como acento: eyebrows, botón primario, página activa, numerales y años.
- Usar `--text` para títulos y etiquetas, y `--text-support` para todo el texto secundario.
- Separar capas con bordes finos (`--line-soft`, `--line`), no con sombras.
- Títulos en Playfair 400, todo en el mismo color.
- Usar siempre las variables del sistema (`--fs-…`, `--space-…`, `--radius-…`, `--shadow-…`) en vez de escribir números sueltos.
- Espacios en múltiplos de 4 (`--space-4` a `--space-180`). El medio paso de 2px solo en detalles pequeños, como los badges.

### No hacer
- No agregar otros colores de acento (azul, verde, violeta). El sitio es monocromático con dorado.
- No usar mayúsculas con tracking fuera del eyebrow y el section-tag. Excepción permitida: los títulos de sección (`h2`) de las páginas legales.
- No usar textos de menos de 12px (`--fs-caption`).
- No usar sombras para dar profundidad. Solo los brillos dorados suaves de la tabla de Sombras.
- No mezclar esquinas en un mismo componente: botones, badges y nav en pastilla (`--radius-pill`), modales en `--radius-md`.
- No poner fondos de color en las tarjetas. Se distinguen por borde o por hover.
- No crear tamaños, espacios ni esquinas fuera de la escala. Si hace falta uno nuevo, primero se agrega a este DESIGN.md.
- No usar rayas ni guiones (— –) como separadores en textos visibles. Usar comas, paréntesis, dos puntos o un punto.
- No destacar palabras en dorado ni en itálica dentro de títulos o párrafos.

## Superficies

| Nivel | Nombre | Valor | Uso |
|---|---|---|---|
| 0 | Base | `#0A0A0A` (`--bg`) | Fondo de página |
| 0 | Pie | `#080809` | Fondo del pie, un poco más oscuro |
| 1 | Sección alterna | `#121214` (degradado desde `#0F0F11`) | Filosofía y sección del socio |
| 1 | Suave | `#121212` (`--bg-soft`) | Hover de tarjetas |
| 2 | Elevada | `#181C24` (`--bg-elev`) | Modales |
| 3 | Overlay | `rgba(10,10,10,.9)` | Fondo detrás del modal abierto |
| 3 | Barra al hacer scroll | Negro casi opaco con desenfoque de 20px | Menú superior fijo |

## Elevación

La profundidad se logra con bordes finos (`--line-soft`, `--line`) y pequeños cambios de fondo, nunca con sombras. Los únicos brillos son los dorados suaves de la tabla de Sombras, y se usan para señalar algo activo (paso encendido, botón en hover, barra de progreso), no para levantar tarjetas.

## Imágenes

Las imágenes son pocas y con intención. La protagonista es el toro dorado facetado del hero de Inicio, sobre fondo negro, como único elemento gráfico grande. La foto del socio es la única fotografía del sitio. En Servicios aparecen los logos de las instituciones aliadas, y sobre todo el sitio hay una textura de ruido casi invisible. No se usan ilustraciones ni fotos genéricas.

- Logos de aliados en `public/logos/` (SVG, PNG y WebP).
- Foto del socio en `public/erick-profile.webp`.
- Imagen del toro en `public/bull_transparent.png` y su versión WebP en `public/images/`.
- Fondo con ruido sutil: textura SVG `feTurbulence` con opacidad 0.028, sobre todo el sitio.
- Imágenes OG para compartir: `public/og-image.png`, generada con `scripts/generate-og-image.cjs`.

## Guía para agentes

**Regla principal:** este DESIGN.md es obligatorio. Cualquier persona o IA que cree o cambie una parte del sitio debe usar solo los tokens que están aquí. Si algo no se puede hacer con ellos, se pregunta antes y no se inventa.

**Antes de entregar cualquier cambio, verificar:**
1. Ningún color, tamaño, espacio, esquina o sombra escrito como número suelto; todo con variables (`--…`).
2. Ningún valor fuera de las escalas de este documento.
3. Que cumpla cada punto de "Hacer y no hacer".
4. Que use un componente existente si hay uno que sirva, en vez de crear uno nuevo.
5. Si hace falta una excepción, pedir aprobación y anotarla en este documento antes de usarla.

**Referencia rápida de colores:**
- fondo de página: `--bg` (#0A0A0A)
- fondo elevado (modal): `--bg-elev` (#181C24)
- hover de tarjeta: `--bg-soft` (#121212)
- texto / títulos: `--text` (#F5F3EF)
- texto / secundario: `--text-support` (#a1a4a5)
- texto / navegación y botón ghost: `--text-ui` (#f0f0f0)
- acento: `--gold` (#C6AA4C), único color de acento
- borde / separador: `--line-soft`; borde dorado: `--line`
- error: `--error` (#e07070)

**Ejemplos de uso correcto:**

1. **Nueva sección:** fondo `--bg`, relleno vertical `--space-120`, contenido dentro de `.container` (ancho `--maxw`). Section-tag dorado encima, título en Playfair `--fs-heading`, todo en el mismo color, y debajo, si hace falta, el subtítulo en Inter `--fs-lead` color `--text-support`. Separar de la sección anterior con un borde `--line-soft`, sin sombras.
2. **Nueva tarjeta:** usar el patrón de Tarjeta de servicio. Fondo `--bg`, relleno `--space-44` × `--space-36`, ícono de Lucide en `--text-dim` que pasa a `--text` en hover, título en Playfair `--fs-subheading` color `--text`, cuerpo en Inter `--fs-body` color `--text-support`. En hover, fondo `--bg-soft`. Sin fondos de color ni sombras.
3. **Nuevo botón:** usar Botón primario o Botón ghost, nunca un estilo nuevo. Esquinas `--radius-pill`, relleno `--space-12` × `--space-16`, Inter `--fs-body-sm` peso 500, sin mayúsculas.
4. **Nuevo badge o etiqueta pequeña:** Inter `--fs-caption`, borde `--line`, esquinas `--radius-pill`, relleno `--space-2` × `--space-12`, texto dorado. Sin mayúsculas.
5. **Nuevo texto destacado o cita:** Cormorant itálica `--fs-quote`, color `--text`, interlineado 1.6. No usar otro tamaño ni fuente.

**Ejemplos de lo que NO se hace:**
- `color: #ffffff` → usar `--text`.
- `padding: 18px` → no existe en la escala; usar `--space-16` o `--space-20`.
- `border-radius: 8px` → no existe; usar `--radius-md` (4px) o `--radius-pill`.
- Un botón azul o con sombra → solo dorado, sin sombras.
- Un título en mayúsculas → solo el eyebrow y el section-tag van en mayúsculas.

## Marcas similares

- **Resend** — Misma base: fondo negro, Inter para interfaz, hero en serif grande, elevación con bordes en vez de sombras y los mismos grises de texto (`#a1a4a5`, `#f0f0f0`). Diferencia: Resend usa violeta y varios acentos; Ascentrategic usa solo dorado, blanco cálido y títulos serif en todo el sitio.

## Inicio rápido

Las variables viven en `:root`. Para un componente nuevo, usa solo estas:

```css
:root {
  --bg: #0A0A0A;
  --bg-soft: #121212;
  --bg-elev: #181C24;
  --gold: #C6AA4C;
  --gold-soft: #B09840;
  --gold-dim: rgba(198,170,76,.55);
  --gold-glow: rgba(198,170,76,.12);
  --line: rgba(198,170,76,.18);
  --line-soft: rgba(255,255,255,.06);
  --text: #F5F3EF;
  --text-dim: #A8A090;
  --text-mute: #6E6960;
  --text-ui: #f0f0f0;
  --text-support: #a1a4a5;
  --error: #e07070;
  --fs-caption: 12px;
  --fs-body-sm: 14px;
  --fs-body: 16px;
  --fs-lead: 18px;
  --fs-subheading-sm: 20px;
  --fs-subheading: 22px;
  --fs-heading-sm: 28px;
  --fs-heading: clamp(28px, 3.5vw, 44px);
  --fs-heading-lg: clamp(32px, 4vw, 54px);
  --fs-display: clamp(40px, 5.5vw, 70px);
  --fs-metric: clamp(40px, 4.5vw, 60px);
  --fs-metric-sm: clamp(36px, 4vw, 52px);
  --fs-feature: 32px;
  --fs-brand: 26px;
  --fs-quote: clamp(19px, 2.2vw, 27px);
  --space-2: 2px;
  --space-4: 4px;
  --space-8: 8px;
  --space-12: 12px;
  --space-16: 16px;
  --space-20: 20px;
  --space-24: 24px;
  --space-28: 28px;
  --space-32: 32px;
  --space-36: 36px;
  --space-40: 40px;
  --space-44: 44px;
  --space-48: 48px;
  --space-52: 52px;
  --space-56: 56px;
  --space-64: 64px;
  --space-72: 72px;
  --space-80: 80px;
  --space-88: 88px;
  --space-100: 100px;
  --space-120: 120px;
  --space-140: 140px;
  --space-180: 180px;
  --radius-pill: 999px;
  --radius-md: 4px;
  --radius-sm: 2px;
  --radius-full: 50%;
  --shadow-progress: 0 0 10px var(--gold-dim);
  --shadow-scroll-dot: 0 0 12px var(--gold-dim), 0 0 24px rgba(198,170,76,.2);
  --shadow-timeline: 0 0 16px var(--gold-glow);
  --shadow-step: 0 0 22px var(--gold-glow);
  --shadow-nav: 0 0 24px var(--gold-glow);
  --serif: "Playfair Display", "Times New Roman", serif;
  --accent: "Cormorant Garamond", "Times New Roman", serif;
  --sans: "Inter", system-ui, -apple-system, sans-serif;
  --maxw: 1240px;
  --ease: cubic-bezier(.25,.1,.25,1);
  --ease-out: cubic-bezier(0,0,.2,1);
}
```

Estas variables viven en un solo archivo, `src/styles/tokens.css`, que se carga en todas las páginas del sitio. Las páginas legales (`public/*.html`) son HTML estático y mantienen su propia copia en su `:root`.
