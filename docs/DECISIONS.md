# DECISIONS.md

2026-12-12 — Ramiro aprueba la nueva descripción de la portada española documentada en [SEO](SEO.md) y confirma el seguimiento mensual privado sin publicaciones automáticas.

2026-11-29 — Ramiro elimina la numeración del menú, las secciones y Servicios, y permite conservar el contador de Proyectos. Define tres tarjetas de servicios de altura natural, retira el tilt de las capturas del carrusel e incorpora Acacias Apart en Rediseños con un comparador de escritorio y otro de celular iniciados a la mitad.

2026-11-29 — Tras revisar los cambios, Ramiro pide enlazar Acacias Apart al sitio del proyecto y dar altura natural a Contacto. Solicita un seguimiento mensual del SEO con aviso previo de las modificaciones propuestas en la web.

2026-11-28 — Ramiro aprueba I2 para compartir la apariencia y el idioma elegido entre el portfolio y el portal público de WebAdmin. El portfolio sigue siendo la referencia visual y mantiene sus rutas estáticas y su navegación. El selector guarda el idioma para uso de WebAdmin. El [contrato](WEBADMIN-INTEGRATION.md) define el formato, la migración y el mantenimiento entre proyectos independientes.

2026-11-02 — Verificación efectiva de medición: Tiempo real de GA4 confirma visita, CTA y copia completada de prueba; no se cuentan como leads. Se protege la salida HTTP consentida mediante callback oficial con límite de 250 ms y fallback independiente, conservando rechazo, clicks modificados y funcionamiento si el tag está bloqueado. QA con destinos simulados, sin consultas reales. No cambia identidad/oferta ni añade dependencias o gastos.

2026-11-02 — Medición orgánica y cierre de acceso a Google: la continuación vincula únicamente la propiedad de dominio ramita.dev con su flujo GA4 y crea una exploración con contacto separado del resto de interacciones. Para conservar atribución SEO sin búsquedas/URLs sensibles, se permite sólo un origen fijo de buscadores conocidos; otros referrers se descartan. Search Console verifica las cinco canonical/indexaciones y una prueba real de obtención de la home; el sitemap actualizado se envía una sola vez por la nueva política de privacidad. Sin cambios DNS, CDN ni servicios pagos. Evidencia, límites y procesamiento pendiente en `docs/ANALYTICS.md`.

2026-11-02 — Continuación GA4: Ramiro pide completar la configuración con herramientas gratuitas. Se comprueba la sesión autorizada y la ausencia de propiedad de ramita.dev; se separa la cuenta del portfolio de Residencias Grupo Casa. Flujo `G-SM3PHE0FHT`, medición mejorada apagada, cuatro dimensiones controladas y retención de usuarios/eventos de dos meses sin renovación. Se configura el ID público en local/CI para activar el consentimiento preparado; no hay servicios pagos, dependencias nuevas ni DNS. `docs/ANALYTICS.md` registra la recepción/configuración efectivas y sus límites.

2026-11-02 — Ramiro autoriza auditoría SEO avanzada, investigación pública, implementación/validación/publicación y medición comercial con consentimiento, preservando identidad y posicionamiento. Se consolidan alias index.html mediante 301 y se amplían resúmenes factuales de cuatro proyectos; se agregan entidades Service/WebPage, locales OG y sitemap consistente. Página utilitaria de Privacidad como soporte de medición. GA preparado sin dependencias y desactivado hasta comprobar la propiedad real; Ramiro autoriza revisar `ramirogperucho@gmail.com` y crear sólo si no existe. Acceso actual a Google bloqueado por el control del navegador, sin DNS ni propiedad nueva. Evidencia/pendientes en `docs/SEO-2026-11.md`; H8 continúa IN PROGRESS.

2026-10-30 — Ramiro autoriza deploy de la actualización y publicación automática desde Git si es posible. Se publica el build estático en Hostinger Premium. Para automatizar sin cambiar de plan se configura GitHub Actions: `main` → check/build → `codex/hostinger-static` (sólo archivos públicos). Ramiro autoriza agregar el acceso a `portfolio`; conexión a esa rama, primera compilación y deploy confirmados. Detalles en `docs/DEPLOYMENT.md`.

## 2026-10-30 — Formatos responsive, centrado visible y tilt leve

Ramiro pide tarjetas apaisadas con capturas desktop para aprovechar el espacio del PC, márgenes visibles simétricos y menos superposición móvil, eliminar el nombre dentro de las tarjetas y las líneas públicas redundantes de créditos, y un tilt 3D leve según la posición del cursor. Se usa breakpoint de 1280 px útiles para escritorio (incluyendo Full HD con ventanas/escalado), picture/source con assets reales, centrado por unión proyectada en móvil y tilt limitado ±2°/±2,5° condicionado a mouse/fine pointer/sin reduced motion. Los créditos dejan de renderizarse por su instrucción explícita; la autoría de Juan Galache de Toro y Ramiro se conserva como hecho en PROJECTS.md. No se afirma una autoría diferente ni se publica la actualización.

## 2026-10-30 — Carrusel de profundidad y capturas acordes al formato

Tras revisar la segunda pasada, Ramiro aporta Depth Carousel Pro como referencia y señala correctamente el error de usar capturas desktop dentro de tarjetas verticales. Confirma la propuesta concreta: tarjetas verticales con capturas mobile reales; información a la izquierda sin captura duplicada en PC; carrusel arriba y texto debajo en móvil; flechas, swipe/arrastre y click, sin autoplay. El activo pasa a una posición frontal común y el resto forma una cola con profundidad. Se preparan capturas mobile de JL Aberturas/Vegan Records y se reutilizan las aprobadas de Residencias/LingoHive. Implementación propia en Astro/CSS/TS, sin comprar ni reutilizar código propietario. Esta confirmación sustituye la pila fija y selección por hover previas; no equivale a aprobación visual final o publicación. DESIGN.md gobierna composición; PROJECTS.md documenta los assets reales.

## 2026-10-30 — Corrección de Proyectos: pila 3D y panel lateral

Ramiro rechaza la interpretación 2D del apartado: solicita tarjetas al mismo nivel vertical con perspectiva y `rotateY`, apiladas de izquierda a derecha. En PC, panel informativo izquierdo con captura, contexto y acción externa; pila derecha con screenshot/nombre de cada proyecto. Hover/foco/click seleccionan, y el enlace externo pasa al panel. Orden de esta pasada: Residencias, JL Aberturas, Vegan Records, LingoHive. Se mantiene móvil con swipe/controles y fallback sin JS; no se cambia el Hero. La aprobación previa del concepto de baraja no se presenta como aprobación del diseño 2D rechazado ni del resultado final 3D. Especificación en DESIGN.md; QA específico separado de la evidencia de primera pasada.

## 2026-10-30 — Hero más breve y portfolio compacto de cuatro proyectos

Ramiro define «Diseño y desarrollo de webs para tu [palabra]», eliminando «sitios» y «presentar» para reducir longitud y evitar limitar la interpretación del servicio. Conserva palabras y comportamiento del Hero; no amplía por sí solo OFFER.md. Solicita sumar JL Aberturas y Vegan Records, aporta URLs/función y confirma autoría integral. Aprueba baraja desktop y tarjetas con swipe/enlace en móvil, con objetivo de una pantalla y crecimiento permitido para no recortar contenido. La presentación compacta conserva estado de Residencias y demo histórica/crédito externo de LingoHive. Hechos/assets en PROJECTS.md; copy en CONTENT.md y `src/content/projects.ts`; interacción en DESIGN.md y ARCHITECTURE.md. WooCommerce es posible demo futura a trabajar en otro chat, sin cliente ficticio ni placeholder. La aprobación del concepto no se presenta como aprobación visual final, publicación o cierre de H8.

## 2026-10-25 — Metadata comercial publicada selectivamente

Ramiro autoriza pasar a producción lo preparado y completa el acceso a la cuenta de Hostinger del sitio. Se publica el build probado de `8fe9c1c`, sólo cinco HTML, tras copia completa de `public_html` a un hermano privado y comparación de los archivos anteriores con el respaldo. Editor y respuestas públicas coinciden con el build nuevo; los otros veinte archivos públicos son idénticos al release anterior. `.htaccess`, DNS y todos los elementos visibles se conservan. Caché purgada mediante el conector y contenido nuevo confirmado; 472 comprobaciones HTTP sin fallos y seis pruebas de navegador aprobadas. Registro y rollback específico en SEO.md. No se declara un nuevo resultado de Lighthouse ni se solicita indexación adicional. **V2-H8 sigue IN PROGRESS / NOT DONE.**

## 2026-10-25 — Ejecución acotada de mejoras de captación SEO

Después de revisar la propuesta, Ramiro pide «Haz todo lo que puedas entonces para mejorar el SEO y posicionamiento». Esta instrucción autoriza implementar y validar la mejora acotada de títulos/descripciones de las cinco versiones, con institucionales y landing pages al mismo nivel y el mercado inicial confirmado. CONTENT.md y las transcripciones registran los textos nuevos; no se atribuye una revisión humana adicional de las traducciones. Se conservan contenido visible, encabezados, arquitectura, diseño, animaciones, dependencias, privacidad y DNS. Ramiro aporta su LinkedIn existente y autoriza iniciar sesión en sus perfiles GitHub/LinkedIn y en hPanel para completar la presencia profesional y publicar selectivamente con respaldo. No se crean perfiles duplicados, cuentas nuevas, gastos ni esquemas de enlaces. La ejecución y validación efectivas se registran en SEO.md; la autorización no equivale a una publicación ya verificada. V2-H8 permanece IN PROGRESS / NOT DONE.

## 2026-10-25 — Prioridad de captación orgánica posterior al cierre técnico

Ramiro consulta nuevas oportunidades de posicionamiento y confirma dar el mismo peso a sitios institucionales y landing pages, manteniendo Argentina/Latinoamérica como mercado inicial. Se propone una etapa de investigación de intención de búsqueda, revisión de metadata/copy y selección de presencia externa relevante. Search Console muestra una muestra inicial de cinco impresiones y cero clics (19–23 de octubre), sin consultas visibles; no permite inferir demanda ni posiciones generales. Las búsquedas propuestas son hipótesis, no volúmenes medidos. Los borradores quedan en `docs/SEO.md` para revisión; no se aprueban por esta decisión nuevas rutas, secciones, perfiles externos, gastos o publicación de copy. El cierre de implementación SEO se conserva y V2-H8 sigue IN PROGRESS / NOT DONE.

## 2026-10-20 — Publicación selectiva y validación de la implementación SEO

Ramiro autorizó explícitamente publicar el paquete SEO, respaldar, modificar de forma controlada `.htaccess`, purgar caché, validar producción y registrar un commit exclusivo, conservando V2-H8 abierto. Se verificó el ZIP del 19 contra el build nuevo: 25/25 miembros iguales y SHA conservado. Se confirmó hPanel/hosting estándar y `public_html`; antes de escribir se copió todo el sitio a un hermano privado. Con dotfiles visibles se confirmó ausencia de `.htaccess`, por lo que se creó uno mínimo sin sustituir reglas. El selector de upload falló antes de transferir el ZIP; se aplicaron sólo cinco HTML generados mediante el editor y el `.htaccess` nuevo, comparando contenido antes de guardar y hashes públicos después. Www 301 conserva ruta/query, 404 propio devuelve 404 real y HTTPS continúa vigente. QA público: 472 checks sin fallos, 24/24 smoke, Lighthouse 100/100/100/100 en ambos perfiles. No cambia diseño/copy/funcionalidad, DNS, dependencias, analítica ni política de bots. Evidencias, delta aplicado y rollback en `docs/SEO.md`; las restricciones anteriores de publicación quedan sustituidas para esta misión. **V2-H8 sigue IN PROGRESS / NOT DONE**.

## 2026-10-20 — Revalidación de cuentas y solicitudes puntuales a Bing

La misión final autorizó evaluar solicitudes para las traducciones pendientes. Tras comprobar acceso y volver a inspeccionar las cuatro, se enviaron una sola vez EN/PT/FR/JA en un lote; contador 1→5 y cuota 99→95. El listado mostró un error temporal después, sin repetir envíos. Google conserva las cinco indexadas; Bing aún no confirma nuevo rastreo. Sitemaps no reenviados, DNS y robots intactos. Seguimiento de informes el 21/22 de octubre; no bloquea el cierre de implementación SEO ni cierra H8.

## 2026-10-19 — Bing verificado, sitemap procesado y solicitud puntual de actualización

La continuación confirma administrador verificado por DNS en Bing, ya completado por Ramiro; no se cambió DNS desde el agente. Se envió una vez el sitemap y se comprobó Success con cinco URLs, cero errores y advertencias. Las cinco inspecciones muestran la home indexada con un bloqueo histórico de robots y los otros cuatro idiomas descubiertos sin rastrear. El tester oficial actual devuelve Allowed; Live URL falla con error genérico tras un reintento. Ramiro autorizó expresamente enviar la home a la cola de indexación, y Bing confirmó Indexing requested. No se envían solicitudes adicionales ni se presenta la cola como rastreo/indexación completados. Informes de rendimiento todavía en preparación; AI Performance BETA muestra ceros y tablas sin datos, con sus límites de interpretación. Evidencia: `qa/seo/bing-webmaster-2026-10-19.json` y capturas bajo `qa/seo/`. Publicación y `.htaccess` mantienen aprobación separada; H8 no se cierra.

## 2026-10-19 — Continuación Search Console con propiedad verificada

Ramiro indicó que ya había autorizado Search Console/Bing y pidió continuar. Al retomar, Search Console mostró la propiedad de dominio `ramita.dev` verificada por DNS y permiso de propietario verificado; el propietario había completado esa verificación, sin cambios DNS del agente. Se envió una vez el sitemap existente y se comprobó procesamiento correcto con cinco páginas descubiertas; las cinco inspecciones del índice confirman páginas indexadas con canonical propia elegida por Google, obtención correcta y rastreo/indexación permitidos. No se solicitaron indexaciones ni se añadió integración permanente. Rendimiento e indexación agregada continúan procesando datos; CWV informa uso insuficiente en 90 días. Acciones manuales y seguridad sin problemas detectados; la preferencia generativa Incluir se observó sin cambiarla. Evidencia: `qa/seo/search-console-2026-10-19.json` y `qa/seo/sitemap-fetch-2026-10-19.json`. La auditoría inicial pendiente se preserva como antecedente. No autoriza publicación ni cierra H8.

## 2026-10-19 — Auditoría SEO y correcciones semánticas locales

Ramiro autorizó ejecutar `docs/prompts/Prompt_SEO.md`: auditoría del repositorio y producción, mejoras locales justificadas y revisión de Search Console/Bing, sin commits, publicación ni DNS sin aprobación. Se ratifica mediante inspección Astro estático con cinco URLs completas, metadata/hreflang/sitemap/robots existentes; no se requiere migración ni nueva arquitectura i18n. Se añade `WebSite` mínimo sólo en raíz para expresar el nombre público existente, se corrige el nombre accesible de SCROLL y se asignan roles de grupo a tres contenedores nombrados del menú. No cambia diseño, copy comercial, animación, dependencias, trackers ni política de bots. Validación y límites en `docs/SEO.md`; redirección www, 404 de hosting y verificación externa siguen pendientes. No equivale a cierre de H8 ni a indexación confirmada.

## 2026-09-26 — V2-H8: ajuste final de copy de Servicios

Ramiro aprobó reemplazar únicamente el segundo y tercer párrafo de capacidades en Servicios. El texto evita reiterar «puedo», mantiene el alcance acordado para Perfil de Empresa de Google y preparación para buscadores/IA sin prometer visibilidad, y presenta en tono directo la revisión y desarrollo de un diseño existente. EN/PT/FR/JA conservan esa estructura conceptual con redacción localizada. No se modifican otros textos, layout, estilos, motion ni geometría. H8 permanece IN PROGRESS; el paquete H8 anterior deja de ser definitivo.

## 2026-09-26 — V2-H8: corrección espacial de la línea Light + negro

Se confirma que la excepción visual aprobada en H7 se limita físicamente a la superficie oscura de Ramiro. El color base de la línea permanece negro en Light + `light-black`; el blanco se recorta a la caja real de `.about`, incluyendo únicamente la parte de trazo y nodos sobre ese fondo. La intersección de Ramiro con el viewport ya no conmuta globalmente el path. Se conserva una única fuente de geometría y se sincronizan `d`, progreso, dashoffset, grosores y nodos en la representación inversa. No cambian los demás accents, Dark, geometría, milestones, pulse o timings. H7 documentó una implementación global incorrecta y su prueba verificó el color computado completo, sin comprobar superposición espacial; el QA espacial de H8 la sustituye. Evidencia: `qa/h8-line-clipping-results.json` y `qa/h8-line-clipping/`. H8 permanece IN PROGRESS; el ZIP previo queda invalidado.

## 2026-09-25 — V2-H8: Hostinger y recuperación 404

Ramiro confirmó Hostinger como hosting final y la publicación manual del contenido de `dist/` en el sitio existente; él hará la carga. El canonical es `https://ramita.dev`. Se conserva el DNS actual y el correo; `www` debe redirigir permanentemente al dominio raíz, conservando ruta y parámetros. Ramiro aprobó sustituir el 404 genérico en inglés por una página mínima propia con `404`, la marca y los cinco enlaces de inicio con etiquetas ya aprobadas. La configuración propuesta de Hostinger permanece fuera de `dist/` y se fusionará con las reglas existentes tras inspeccionarlas. Estas decisiones no acreditan publicación ni validaciones de producción; V2-H8 sigue IN PROGRESS.

## 2026-09-25 — V2-H7: Light + negro en la escena Ramiro

Ramiro aprobó una excepción visual limitada a Light + accent negro mientras la escena Ramiro está visible: línea continua, enlace GitHub y outline de foco de GitHub usan blanco inverso `#F1F0EC`; al salir de la escena la línea vuelve al accent negro. La transición de color se desactiva con reduced motion y la geometría no cambia. Dark y todos los demás accents conservan su comportamiento anterior. Las cuatro combinaciones Light no negras mantienen sus ratios medidos de contraste bajo AA en GitHub y se documentan como excepción P2 de alcance limitado; no se alteran por esta decisión. Regresión desktop/mobile, entrada/salida, hover/foco, cinco accents Light, Dark, reduced motion y geometría en `qa/h7-results.json`; NVDA real en Windows y touch físico real fueron reportados PASS por Ramiro, con modelos/versiones/URL no informados.

## 2026-09-25 — V2-H7: cierre con pruebas reales esenciales

Ramiro confirmó que H7 requiere una prueba real con lector de pantalla (NVDA en Windows basta), touch en al menos un dispositivo físico, QA ejecutable, build/check limpios y cero P0/P1. Safari desktop, iPhone/iPad real, Firefox, Chrome Android adicional y versiones anteriores son QA adicional no bloqueante cuando no estén disponibles; se registran como limitaciones de cobertura sin fingir que se probaron. Todo P0/P1 descubierto por una prueba externa realizada debe corregirse antes del cierre. H8 conserva el QA dependiente del dominio publicado.

## 2026-09-25 — H6.F: assets, SEO y marca aprobados

Ramiro seleccionó el concepto `r.` derivado de la palabra existente `ramita.dev` para favicon y la composición social con la oferta localizada como foco; el 2026-09-25 aprobó visualmente favicon, ICO, Apple Touch Icon y las cinco imágenes sociales ES/EN/PT/FR/JA. Se generaron el SVG autónomo, ICO 16/32/64, Apple 180 y cinco PNG 1200 × 630 en la paleta aprobada, sin nueva identidad, manifest, framework ni dependencia de producción. BaseLayout reutiliza copy social localizado en Open Graph y Twitter/X; sitemap XML estático y robots salen de las rutas y `Astro.site`, sin decidir hosting. Build, check y QA focalizado de cinco locales pasan según `qa/h6f-results.json`; social no se descarga en la navegación normal y JS cliente conserva el mismo bundle. Como último ajuste autorizado, sólo el punto de `ramita.dev` en Header/Footer toma `var(--accent)` con CSS; QA en 12 combinaciones confirma cambio inmediato, geometría tipográfica conservada y cobertura Light/Dark, seis accents y desktop/mobile (`qa/h6f-brand-results.json`, capturas en `qa/h6f/brand/`). **H6.F COMPLETE; V2-H6 CLOSED — 2026-09-25.** H7 continúa NOT STARTED; hosting y QA de producción quedan para H8.

## 2026-09-25 — H6.E: integrar LingoHive como segundo caso

Se integra LingoHive después de Residencias, en el mismo sistema editorial y sin rediseñar Proyectos. La demo se presenta como histórica de un proyecto freelance real cuyo sitio estuvo publicado y en uso; se informa que el negocio ya no está activo y que precios/testimonios son históricos. El CTA localizado «Ver demo» usa `https://lingo-hive.vercel.app/`. Los créditos visibles distinguen diseño e identidad visual de Juan Galache de Toro y desarrollo web de Ramiro Garcia. La síntesis tecnológica se limita a Astro 5 y Tailwind CSS 4. Se integran únicamente las capturas reales aprobadas, 1440 × 900 y 390 × 844, como WebP calidad indicada 0,84, dimensiones preservadas, lazy loading, sin CLS: 127.838 B PNG → 79.838 B WebP, ahorro 48.000 B (37,55 %).

La línea continua conserva la ruta y el comportamiento H5; sólo se corrige la referencia de salida para medir el bloque de créditos del último caso, recalculada con el layout en compact y desktop. No se agregan dependencias ni motion específico. Se regenera el subset Noto JP tras el copy/captions JA de H6.E; pasa de 86.576 B/372 codepoints a 90.260 B/388 codepoints y sigue cargándose sólo en JA. Build de cinco rutas y `pnpm check` pasan sin diagnósticos; 13 escenarios H6.E, diez regresiones H6.B, teclas/touch/reduced motion, línea, overflow y consola aprobados en `qa/h6e-results.json` y `qa/h6b-results.json`. **H6.E COMPLETE; H6 global IN PROGRESS hasta H6.F.**

## 2026-09-25 — H6.B: capturas finales de Residencias

Ramiro aprueba el par real Casa San Juan desktop / Home «Nuestras residencias» mobile y sus derivados WebP calidad 84. H6.B sustituye los PNG públicos, conserva dimensiones y lazy loading y ajusta captions/alt ES/EN/PT/FR/JA a las vistas efectivas; el rótulo español dentro de la captura mobile se cita literalmente en las traducciones. No se agregan `picture`, `srcset` ni AVIF sin ventaja demostrada. La reducción del par es de 671.231 a 150.614 B (77,56 %), con QA local de diez combinaciones idioma/ancho y CLS 0 al cargar las imágenes. H6.B queda COMPLETE; H6 global continúa IN PROGRESS hasta integrar LingoHive y completar el resto de fases.

## 2026-09-24 — Alcance V2-H6: dos casos obligatorios

Ramiro confirma que H6 debe terminar con Residencias Grupo Casa y LingoHive integrados en Proyectos. Primero se ejecutan H6.A–D; LingoHive se sanitiza, pule y despliega en Vercel en otro repositorio/chat; después H6.E incorpora demo, capturas reales, copy/traducciones aprobados y créditos visibles «Diseño: Juan Galache de Toro / Desarrollo: Ramiro Garcia»; H6.F completa assets y SEO. No se rediseña Proyectos antes de tener el material real. La URL vigente del preview de ramita.dev se solicita si no puede recuperarse; localhost no sustituye las mediciones iniciales. Esta decisión sustituye el diferimiento y la ausencia de bloqueo registrados en H2 sin reabrir sus cierres históricos. H6 permanece abierto hasta integrar ambos casos y validar el alcance aplicable.

## 2026-09-24 — Cierre V2-H5 y navegación interna sin hashes JS

Ramiro aprueba formalmente el QA visual/funcional humano en desktop, mobile real y deployment Vercel. Se cierra V2-H5: menú fullscreen numerado, Hero rotativo con fallback estable, Servicios sticky, línea continua desktop/mobile derivada del layout y reversible, escena Ramiro Garcia, cursor sólo para fine pointer, Contacto con email dominante/SCROLL/IR ARRIBA, reduced motion y preferencias theme/accent por theme. La última corrección conserva scroll nativo suave y foco al navegar por JS, pero no añade fragmentos a la URL; un fragmento existente se quita con `history.replaceState`. Sin JS, los anchors siguen usando fragmentos, y el selector de idioma conserva los que estén presentes al cambiar de ruta. Build/typecheck y checks actuales pasan; los scripts QA antiguos con supuestos de geometría superados quedan como historia, no como evidencia de la configuración vigente. No se afirma haber ejecutado lector de pantalla exhaustivo, Safari/iOS ni matriz completa de versiones: QA adicional pre-release. El reporte Lighthouse real de Vercel aportado por Ramiro (CSS render-blocking ~7,4 KiB, PNG mobile Residencias ~125 KiB de ahorro potencial, forced reflow) se transfiere a H6 sin optimización en H5. Vercel usado para QA no fija hosting definitivo. **V2-H5 CLOSED; V2-H6 NOT STARTED**; DONE.md permanece abierto.

## 2026-09-24 — V2-H5: segunda pasada final de Menú y Hero

La segunda pasada aprobada corrige exclusivamente el inicio perceptual del cierre circular, el scroll de navegación interna y el clipping horizontal del reveal del Hero. El radio de cierre parte del perímetro realmente visible (sin modificar apertura ni duración); la navegación inicia scrollIntoView nativo en paralelo al cierre, actualiza el fragmento sin salto, realinea tras restaurar el layout y enfoca al terminar el overlay; reduced motion usa auto. Overscan horizontal compensado se aplica a los glifos sin cambiar Instrument Sans, tracking, timing ni ancho reservado, incluyendo el max-width compacto. QA y pruebas registradas en qa/h5-menu-hero-final-pass-results.json. No se modifica la línea ni otros componentes; H5 sigue IN PROGRESS y H6 NOT STARTED.

## 2026-09-24 — V2-H5: novena pasada final, primera de dos

Ramiro autoriza únicamente ajustar aire/altura selectiva en Hero, Ramiro y Contacto mobile (Servicios/Proyectos naturales), compartir una misma referencia geométrica para el primer y último X vertical compact, y corregir desktop Servicios→Proyectos→Ramiro: entrar a Proyectos y bajar por izquierda, girar a derecha en su salida y bajar por el corredor derecho exterior al contenido de Ramiro. Se conservan ruta compact, milestones/longitud real, reduced motion, Contacto desktop, accent/fondo y el resto de componentes. Menú y palabra rotativa del Hero quedan expresamente para la segunda pasada; no cerrar H5 ni avanzar a H6.

## 2026-09-24 — V2-H5: corrección puntual del path Servicios→Proyectos

Ramiro reemplaza sólo la geometría desktop posterior a Rediseños: giro a la derecha hacia el gutter derivado del primer párrafo «Según el alcance…», descenso con aire por su izquierda, giro a la izquierda una vez superado el bloque y bajada por el corredor izquierdo al comenzar Proyectos. No se permite retorno al lado derecho ni horizontal ancho sobre Proyectos. Anclas: último panel real, párrafo de capacidades, sección/corredor izquierdo real de Proyectos. Se mantienen progreso 85/15, milestones, curvas ortogonales suavizadas, reversibilidad y reduced motion. Mobile/tablet, demás tramos de Servicios, Proyectos, Ramiro y Contacto no cambian. QA de cinco idiomas en las tres resoluciones desktop pasó; H5 continúa IN PROGRESS y H6 no se inicia.

## 2026-09-24 — V2-H5: octava pasada compact/Servicios

El QA real reporta corredores compact pegados a los bordes y horizontales resueltos en pocos píxeles de scroll. Se derivan los gutters desde el rail CSS y se distribuye 85% del intervalo compact por longitud real del SVG, manteniendo 15% de anclaje estructural y reversibilidad nativa; desktop aplica esa proporción sólo entre services-entry y Proyectos, dejando intacto el ritmo posterior. En desktop el tramo Servicios cruza el stack a la altura de Landing Pages, reaparece y baja por izquierda, y después rodea capabilities desde su lado izquierdo antes de volver a la ruta previa a Proyectos. El trigger obtiene target de 48 px sin mover su glifo. Ramiro dark recibe un token de superficie más oscuro que el canvas sin cambiar accent/textos/GitHub. Escape inicia menu-close en el frame siguiente (~21 ms) con delay cero; los 430 ms existentes mantienen inert/focus trap hasta que termina la animación, así que no se modifican. No se cierra H5 ni se inicia H6.

## 2026-09-24 — V2-H5: séptima pasada de geometría del path

Ramiro corrige el recorrido desktop/compacto sin reabrir componentes: el path desktop pasa por el gutter derecho fuera del contenido de Ramiro y entra a Contacto con un giro breve a la izquierda; descenso y nodo final quedan centrados sobre IR ARRIBA. Compact (<1024 px) mantiene los extremos vigentes y alterna corredores reales derecha/izquierda/derecha/izquierda/derecha en los espacios intro/card o entre secciones. Los cambios de dirección siguen anclados al layout, usan el mismo accent, no agregan halo ni segunda traza y conservan path ortogonal, scroll nativo, milestones y reversibilidad. La lectura de geometría cancela transforms de [data-reveal] para que un reveal transitorio no desplace los gaps calculados. Verificación: 45 combinaciones idioma/viewport, build de cinco rutas, astro check limpio, resize y reduced motion; H5 permanece IN PROGRESS y H6 NOT STARTED.

## 2026-09-23 — V2-H5: curva final, scrollbar y títulos de pestaña

Ramiro limita esta pasada a un cierre desktop de la línea con giro ortogonal suave desde el interior de Contacto hacia un nodo fuera del rail, cercano a IR ARRIBA y anclado al layout; mobile no se rediseña y se evaluará en dispositivo real. La scrollbar permanece nativa y toma accent/theme mediante CSS, ocultando flechas donde el navegador lo permita. El índice 05 recupera el baseline compartido por 02–04. Los cinco títulos de pestaña pasan a empezar por ramita en minúscula, según CONTENT y la tabla de idiomas; no se reabre el resto de SEO. Contacto sigue intencionalmente sin formulario. No se cierra H5 ni se inicia H6.

## 2026-09-23 — V2-H5: cierre visual de Contacto y control de versiones

Ramiro recupera Contacto como escena flexible de al menos un viewport en desktop, sin restaurar padding inferior excesivo; mobile conserva altura natural. El final de la línea se mide desde «IR ARRIBA» y queda próximo pero separado del botón, con pulso intacto y Back to top sin hash. Pressed del cursor baja a 12 px; normal/hover siguen en 18/30 px. Autoriza inicializar Git en `C:\Codigo\portfolio`, registrar el estado actual en `main` y subirlo al remoto de código fuente `https://github.com/ramiro-gp/portfolio.git`, sin deployment ni cierre de H5. El remoto se comprobó vacío antes del primer commit; QA generado y prototipos se conservan, mientras dependencias, build, caches, logs, temporales y env locales se ignoran. **H5 IN PROGRESS**.

## 2026-09-22 — V2-H5: cuarta pasada de recorrido y QA visual

Ramiro sustituye el mapeo global scroll→longitud por milestones estructurales de layout y permite rutas SVG distintas para desktop y mobile/tablet. La línea no necesita visibilidad constante: puede quedar atrás o desaparecer detrás de las gigantocards, pero no anticipar contenido ni cruzar los textos de Servicios. Desktop retrasa la primera curva, entra al centro del stack, sale hacia la izquierda del copy inferior y conserva el recorrido posterior; compact usa una ruta propia más simple. El cursor baja a 14/18/30 px (pressed/normal/hover) y Contacto reduce el espacio inferior sobrante. Sin rediseñar componentes, cambiar stack ni abrir H6. **H5 IN PROGRESS**.

## 2026-09-22 — V2-H5: tercera pasada de QA visual

Ramiro aprueba reforzar línea (17/8,5 px) y nodos (radio 20/12,5 px), pulso radial relleno cada 3,5 s, eliminación total del under-stroke, y GitHub en Ramiro con el accent elegido. El progreso del trazo deja de perseguir una Y del viewport y pasa a recorrer longitud física de path por scroll nativo reversible. SCROLL navega suavemente a Servicios y el control IR ARRIBA vuelve a scroll 0 sin hash; reduced motion salta. El cursor fine pointer pasa a 16/36/50 px (pressed/normal/hover). Hero, headings y copy aumentan de escala; cada carácter del estado visual entra desde abajo durante un reveal total cercano a 400 ms, sin cambiar el clarifier. No se abre H6 ni se cierra H5.

## 2026-09-22 — V2-H5: segunda pasada de refinamiento y bugs

Ramiro solicita más presencia para línea/nodos y un pulso radial discreto, mismo accent de punta a punta con separación neutra contextual, recorrido fuera de los textos auxiliares de Servicios, leve aumento tipográfico y enlace localizado «Ir arriba» en Contacto. Se corrigen la superficie full-bleed de Ramiro que podía desbordar con scrollbar clásico y el contorno excesivo de la sección enfocada tras navegar por idioma/fragmento, preservando foco visible. No se cambia stack, menú, Hero conceptual, secciones, screenshots ni diez accents. **H5 IN PROGRESS**; QA y aprobación pendientes.

## 2026-09-22 — V2-H5: refinamiento visual posterior aprobado

Ramiro aprueba sobre la aplicación Astro actual, sin nueva fase ni cierre de H5, una línea más presente con giros ortogonales suavizados, nodos sólidos y progreso ligado a la altura visible; Hero con reveal breve por caracteres e indicador SCROLL secundario; cierre reverso del fullscreen; MODO y COLOR PRINCIPAL visibles sin submenú Aspecto; underline independiente por link; rótulo 04 «Ramiro Garcia» en cinco idiomas; retirada de divisores globales; y Ramiro como escena oscura sólo dentro del Light default. Path y cursor usan contraste contextual. Servicios sticky, Proyectos claro, capturas reales provisionales, oferta y diez accents se mantienen. QA y aprobación visual siguen pendientes; **H5 IN PROGRESS**.

## 2026-09-22 — V2-H5: ratificación técnica y estado de QA

La implementación H5 usa Astro 7.3 estático, TypeScript strict, pnpm y CSS/scripts propios, sin Tailwind, framework cliente, librería de motion ni smooth scroll. `localStorage` guarda el theme y el último accent válido de cada theme con fallback light/verde; dark nuevo usa naranja. Se prepara JSON-LD `Person` sólo con nombre, URL y GitHub confirmados. El hosting sigue sin elegirse. H5.A–G están implementados, pero H5 continúa **IN PROGRESS** hasta completar la matriz manual de browsers/dispositivos, lector de pantalla y aprobación visual/funcional; las capturas finales, WOFF2 JA y SEO/deployment final siguen en H6–H8.

## 2026-09-21 — V2-H5: alcance de interacción aprobado posteriormente

Ramiro aprueba implementar en H5, y no sólo especificar, la base estática y las interacciones del plan H5.A–H: menú fullscreen modal al mejorarse con JS, navegación y secciones numeradas, Servicios con tres paneles sticky cuando sea cómodo, rótulo «Proyectos», Hero rotativo accesible, reveals one-shot, microinteracciones, cursor fine-pointer y línea continua como fase tardía. Esta aprobación sustituye sólo los contratos H3/H4 incompatibles indicados en DESIGN y ARCHITECTURE; H0–H4 permanecen cerrados. H6 conserva assets definitivos, WOFF2 JA, integración SEO y hosting por confirmar. Sin framework cliente ni librería de motion.

Registro de decisiones, no sustituto de las fuentes de verdad activas.

## 2026-09-21 — V2-H4 cerrado: idiomas y sistema visual (superseding)

Ramiro aprueba ES/EN/PT/FR/JA tras los ajustes lingüísticos indicados en `docs/locales/`, incluida la estructura natural EN «Website design and development for your [word]», la flexión seu/sua en PT y la estructura JA «［語］を紹介するウェブサイトのデザイン・開発». El copy ES aprobado no se modifica. Metadata textual prevista aprobada por consistencia; captions y alt sujetos a la selección exacta de screenshots siguen diferidos a H6.

Ramiro aprueba el sistema visual estático vigente, los diez accents exactos documentados en DESIGN.md, light con verde `#176844` como default global, dark con naranja como default de ese theme y Aspecto como control discreto. Quiet Interactive queda revalidado como interacción sobria; Instrument Sans y fallback Noto Sans JP mantienen sus roles. Esta aprobación sustituye los estados anteriores «candidatos», «composición pendiente» y «traducciones por revisar» en los documentos activos.

Contrato H5 para Menú/Aspecto: Light/Dark y accents se aplican inmediatamente sin cerrar el panel, permitiendo combinaciones consecutivas. Cerrar al navegar a sección, cambiar idioma y navegar, Escape, click/tap fuera o nuevo accionamiento del trigger. Tab/salida de foco solos no cierran. No se implementa en H4. Tras auditoría de consistencia, V2-H4 queda **CLOSED**; V2-H5 permanece **NOT STARTED**. El par final de capturas de Residencias, sus captions/alt y el asset WOFF2 JA optimizado pertenecen a H6.

## 2026-09-21 — V2-H4: fuente ES aprobada, traducciones y evidencia

Ramiro aprueba el copy fuente ES vigente de Header, Hero, Servicios, Residencias, Ramiro/proceso, Contacto, Footer, etiquetas y estados. `prototypes/v2-h4/v2/ES-COPY-APPROVED.md` lo transcribe sin reformulación; `docs/locales/` contiene EN/PT/FR/JA completos para revisión, incluidas etiquetas accesibles, feedback futuro, metadata y disclosure no-ES. No publicar traducciones hasta aprobación. El Hero mantiene fallback sin punto, clarifier exacto y secuencia fija; la animación permanece en H5.

Se aprueba el tratamiento de Residencias como evidencia real desktop + mobile, sin mockups, con tamaño suficiente y captions factuales. `SCREENSHOT_SELECTION = DEFERRED_TO_IMPLEMENTATION`: las capturas exactas y captions/alt dependientes de ellas pueden cambiar en H6 sin reabrir H4 si representan la misma versión vigente, no muestran residentes identificables ni modifican claims o arquitectura. El par actual no es definitivo. Estado «En desarrollo» y «Ver sitio» al deployment confirmado permanecen.

Noto Sans JP es el fallback fijado para glifos japoneses, manteniendo Instrument Sans para latín. Se usa una copia local genérica OFL sólo para revisión H4; WOFF2 autoalojado optimizado y pesos necesarios se preparan en H6 sobre el corpus JA aprobado. Rutas y códigos: `/` es, `/en/` en, `/pt/` pt, `/fr/` fr, `/ja/` ja; etiquetas completas cuando haya espacio. H4 continúa IN PROGRESS por revisión de traducciones y aprobación visual final; H5 NOT STARTED.

## 2026-09-21 — V2-H4: patch menor de deployment y copy (superseding)

Residencias Grupo Casa continúa **en desarrollo**, pero su deployment público navegable queda confirmado en <https://residenciasgrupocasa.com.ar/>. Sustituye las reglas activas que omitían el enlace: el caso puede incluir la acción secundaria «Ver sitio», sin sustituir screenshots curadas ni convertir el par actual en selección definitiva.

El Hero elimina el punto final del headline y fija el fallback «Diseño y desarrollo de sitios web para presentar tu proyecto». El clarifier de muestra pasa a «Soy Ramiro Garcia. Trabajo con vos desde la definición hasta la publicación de tu web.» La secuencia de palabras no cambia; la continuidad posterior se comunica fuera del Hero.

Japonés queda fijado como `ja`, `/ja/` y `lang`/`hreflang` `ja`; no `jp`. Francés usa `/fr/`. Cuando haya espacio, la UI muestra `日本語`. Los icon buttons de copia deben tener cursor pointer, foco visible, target cómodo y nombres accesibles; feedback funcional sigue en H5. H4 IN PROGRESS; H5 NOT STARTED; sin producción.

## 2026-09-21 — V2-H4: decisiones posteriores de alcance y contenido (superseding)

Ramiro fija **light como theme default** con accent verde profundo `#176844`; dark queda disponible con naranja como accent default y azul sigue como alternativa light. Sustituye el default dark registrado en la iteración 2 sin reabrir H1/H2/H3. Personalización de accents conservada; técnica final en H5.

El Hero sustituye la dirección de headline estático por «Diseño y desarrollo de sitios web para presentar tu [palabra variable]», con secuencia fija servicio → proyecto → marca → producto → portfolio → campaña; sin «tienda». H4 define estado estático y fallback «proyecto», no movimiento. La puesta online no cierra necesariamente el vínculo: estabilización de la entrega y mantenimiento/evolución posterior son alcances distintos, ambos acordados por proyecto. Clarifier exacto sigue DRAFT.

SEO técnico continúa. Se agregan como capacidades complementarias condicionadas al alcance Perfil de Empresa de Google para negocios locales y preparación técnica para buscadores/asistentes de IA, sin garantías de rankings, reseñas, recomendaciones, citas, tráfico o resultados comerciales. Servicios sigue con tres tipos principales.

Contacto conserva email principal y WhatsApp secundario, con icono de copia junto a cada dato y nombres accesibles «Copiar email»/«Copiar teléfono»; sustituye el botón textual independiente. Idiomas pasan a ES/EN/PT/FR/JA con paridad; español es fuente. Sólo fuera de ES aparece una nota discreta sobre español hablado y uso de IA/traducción con contexto de proyecto. Instrument Sans no cubre japonés: fallback JA a probar sin reemplazar la familia latina global. Fuentes activas: PRODUCT, POSITIONING, OFFER, CONTENT, DESIGN, ARCHITECTURE; hitos en ROADMAP y criterio de release en DONE. PROJECTS no cambia. H4 IN PROGRESS; H5 NOT STARTED; sin producción.

## 2026-09-21 — V2-H4: iteración visual 2 y contacto secundario

Decisiones explícitas de Ramiro: dark predeterminado/naranja, light predeterminado con verde profundo (`#176844`) y azul alternativo; personalización de accents restaurada. Reemplazan light only y verde fijo único de la primera prueba. Cinco candidatos por theme procedentes de V1; valores exactos pendientes. Memoria conceptual independiente y selección de accent sin cierre automático deseado; técnica e interacción finales en H5.

Claridad editorial recibe influencia japonesa exclusivamente compositiva: espacio deliberado, asimetría controlada, ritmo y reglas finas. Sin motivos culturales literales. Hero, header y mobile aprobados como bases; Servicios/About requieren exploración, no aprobación final. Residencias conserva placeholders y copy sigue DRAFT.

WhatsApp confirmado: +54 9 11 5135-4489, https://wa.me/5491151354489. Email principal; WhatsApp alternativa secundaria; copiar email utilidad; GitHub sólo en Ramiro. Sustituye la exclusividad comercial del email registrada en H1–H3 sin reabrir esos hitos. Fuentes activas actualizadas: PRODUCT, OFFER, CONTENT, DESIGN y alcance de ARCHITECTURE.

Iteración 2 aislada, conservando la anterior. H4 IN PROGRESS, sin producción ni avance a H5. No se aprueban preferencias finales, screenshots, copy ni composición definitiva de Servicios/About.

## 2026-09-20 — V2-H3: Commercial UX aprobado

Ramiro aprobó el conjunto al pedir implementar el plan, después de confirmar CTA inicial hacia Contacto y header persistente. Alcance de implementación: documentación del UX, sin código ni avance a H4.

- Single-page comercial por idioma con Hero → Servicios → Caso real → Ramiro y forma de trabajo → Contacto. La cantidad real de contenido no justifica páginas secundarias. Header/footer auxiliares; sin espacios reservados a futuros casos.
- Hero centrado en oferta, utilidad y prestación personal; único CTA a Contacto. Email visible como acción mailto al cierre, copia auxiliar incluida para webmail/sin cliente configurado. Sin CTA intermedio; GitHub aparece una sola vez en Ramiro.
- Header persistente como único sticky para orientación y contacto durante el caso. Desktop con cuatro destinos e idiomas explícitos; mobile con menú no modal, navegación seguida de idiomas y estados de teclado/touch/foco definidos. Sin Preferencias heredadas; theme/accent siguen REVISIT.
- Servicios como oferta única con tres aplicaciones, capacidades según alcance y diseño externo complementario, sin cards ni botones individuales. Perfil y proceso permanecen integrados.
- Residencias con cuatro unidades y dos figuras desktop/mobile; mobile muestra primero su figura. Estado junto al nombre; ausencia de deployment se trata omitiendo enlace, sin botón deshabilitado. Sin página dedicada, galería, lightbox o LingoHive.
- Wireframes 1440×900 y 390×844 definen segmentos continuos, sin alturas obligatorias. Responsive por espacio disponible, scroll nativo, accesibilidad y mejora progresiva explícitos.
- Footer limitado a ramita.dev y Ramiro Garcia. No se aprueban copy, screenshots exactos, tipografía, color, motion ni sistema visual.
- Se corrige el pendiente obsoleto de idioma fuente en POSITIONING: español ya aprobado por H2.

Fuentes activas: PRODUCT para arquitectura, CONTENT para distribución pública, DESIGN para UX/wireframes/handoff y ARCHITECTURE para contratos compatibles con i18n y requisitos técnicos conservados. Auditoría y cierre en ROADMAP. Los antecedentes V1 y hechos de PROJECTS permanecen intactos.

## 2026-09-20 — V2-H2: Content architecture & evidence cerrado

Decisiones confirmadas:

- Recorrido conceptual mínimo: oferta y orientación inicial → encaje y alcance → evidencia real → Ramiro y forma de trabajo → contacto. No fija secciones visuales, layout, navegación ni header; esos puntos pertenecen a V2-H3.
- El Hero debe priorizar la oferta, el resultado general para el cliente, a Ramiro como prestador y una acción de contacto. Tipos de sitio, acompañamiento hasta publicación, nombre y título son secundarios; stack, métricas, proceso completo y detalles de casos quedan fuera.
- La oferta se presenta como un único servicio aplicado a institucionales, landing pages y rediseños. Responsive, formularios, SEO técnico, performance y publicación son capacidades integradas según alcance, no servicios aislados ni inclusiones automáticas.
- El proceso entender → definir → diseñar → desarrollar → revisar → publicar y comprobar se incorpora brevemente dentro de la presentación profesional, sin bloque autónomo obligatorio ni promesas de reuniones, revisiones, plazos o soporte.
- Residencias Grupo Casa es el único caso de V1. Se muestra como resumen dentro del recorrido principal, puede publicarse como trabajo en desarrollo si se declara su estado y no tendrá enlace hasta confirmar y comprobar el deployment.
- Decisión histórica H2, sustituida por la instrucción de H6: LingoHive quedó diferido entonces, con modelo y precondiciones documentados, sin teaser, placeholder ni espacio público reservado. H6 exige ahora integrarlo antes de su cierre y del lanzamiento.
- El idioma fuente del copy será español; ES, EN y PT deben mantener información, atribuciones, límites y estados equivalentes.
- Email es la acción comercial principal. La información sugerida para el primer mensaje es opcional y no se incorpora formulario, WhatsApp ni calendario.
- Se aprueba una política explícita contra contenido de relleno, evidencia artificial, claims sin vigencia y CV/tech wall.

Fuentes activas: PRODUCT para arquitectura conceptual; CONTENT para requisitos y expresión pública; PROJECTS para selección, hechos, atribución, permisos y precondiciones. V2-H3 recibe esta jerarquía sin decisiones visuales heredadas.

## 2026-09-20 — V2-H1: Positioning & offer cerrado

Decisiones confirmadas:

- Denominación conceptual de la oferta: **diseño y desarrollo de sitios web**, desde la definición del proyecto hasta su publicación y con alcance acordado en cada caso. No es copy final ni Hero.
- Propuesta de valor: un servicio que conecta definición, diseño e implementación con un único interlocutor responsable de la entrega acordada.
- Diferenciadores: continuidad entre diseño e implementación; trato directo con quien realiza el trabajo; criterio visual y técnico aplicado conjuntamente; e implementación de dirección visual externa. Se presentan como capacidades, no como superioridad frente a otros profesionales.
- Proceso conceptual: entender → definir → diseñar → desarrollar → revisar → publicar y comprobar. En diseño externo, diseño puede ser revisión del material y resolución de faltantes acordados. No fija secciones, reuniones, revisiones ilimitadas ni documentos comerciales.
- Rediseños: evaluación previa para decidir entre intervenir sobre el sitio existente o reconstruirlo. Sin promesas previas de reutilización de código, migración sin problemas, rankings, mejoras cuantificadas ni fechas.
- Estabilización post-launch: instancia acotada para problemas atribuibles a la entrega respecto del alcance acordado; excluye automáticamente nuevas funcionalidades, ampliaciones, cambios futuros de contenido, mantenimiento recurrente, soporte indefinido y problemas de terceros o modificaciones posteriores. Cobertura y duración se acuerdan por proyecto.
- SEO técnico integrado cuando corresponda: estructura semántica, metadata, indexabilidad técnica, datos estructurados y performance según alcance. Una buena base técnica no garantiza indexación ni resultados concretos. Excluye estrategia de contenidos, keyword research, marketing y SEO recurrente; no promete rankings, tráfico, rich results ni ventas.
- Email sigue como único canal comercial inicial; GitHub es respaldo profesional.

Fuentes activas: POSITIONING y OFFER; PRODUCT resume el alcance. V2-H1 queda cerrado tras auditoría documental de consistencia. V2-H2 no se inicia con esta decisión.

## 2026-09-20 — Product reset: V2 Commercial Personal Website activo

Decisión confirmada: **RESET PRODUCT LAYER AND REUSE EVIDENCE**.
V1 queda histórica. V2 es el sitio comercial personal de Ramiro para vender servicios web, con casos como evidencia y presentación profesional subordinada a confianza.
Prioridad: vender, generar confianza, demostrar y presentar al profesional.

- Mercado inicial sin nicho: pequeños negocios, profesionales, emprendimientos, empresas con necesidad institucional, landings y webs desactualizadas. Argentina/Latinoamérica como mercado natural; proyectos remotos internacionales aceptados.
- ES / EN / PT sin claims de fluidez oral.
- Oferta principal: diseño y desarrollo integral; institucionales, landings y rediseños con evaluación previa.
- Implementación de diseño externo como capacidad complementaria.
- Responsive, UX/UI, SEO técnico, performance, formularios, integraciones y deployment/hosting integrados cuando corresponda, no servicios aislados por defecto.
- Full stack según necesidad, sin vender cualquier sistema.
- Posible soporte acotado de estabilización; sin mantenimiento recurrente ni soporte indefinido.
- Lenguaje comercial de diseño y desarrollo web; título profesional real conservado sin imponerlo como protagonista del Hero.
- Email como canal comercial inicial; GitHub como respaldo. WhatsApp, formulario y calendario futuros, no incorporados.
- Sin precios públicos, paquetes, tiempos inventados ni copy final nuevo.

Fuentes activas: PRODUCT, POSITIONING y OFFER. PROJECTS concentra hechos, autoría, permisos y auditorías; CONTENT sólo su expresión pública aprobada y datos canónicos.
Autoridad completa en AGENTS. Roadmap activo V2-H0–V2-H8 en ROADMAP; sólo V2-H0 autorizado en este cambio.

### KEEP — evidencia y calidad

Identidad/contacto, hechos profesionales, evidencia de ambos proyectos, permisos y límites de atribución; accesibilidad, responsive, browser support, QA, performance e i18n.
Las auditorías describen sus versiones históricas; no se presentan como nuevas verificaciones.

### REVISIT — sin aprobación automática para V2

Quiet Interactive, Instrument Sans, paleta, accents, dark/light y selector de accent, con valores y comportamientos conservados en DESIGN/ARCHITECTURE.
Stack/versiones previas se ratificarán en V2-H5, sin actualización en este reset.

### INVALIDATE — decisiones que no gobiernan V2

Recruiter/CV como objetivo rector; estructura obligatoria Hero/About/Projects/Contact; Concept A; nombre de Ramiro como protagonista obligatorio; ausencia obligatoria de CTA; UX Skeleton H2 anterior; H3 como dirección activa.
No se aprueba todavía una estructura, Hero o navegación sustitutos. Ningún cierre V1 cierra hitos V2.

# Registro V1 histórico

Las entradas siguientes se conservan por trazabilidad. Sus aprobaciones y estados sólo describen V1.
Su tratamiento vigente (KEEP / REVISIT / INVALIDATE) está arriba y en los documentos activos.

## V1 histórico — 2026-09-11 — Producto

- Dominio: `ramita.dev`.
- Nombre visible: Ramiro Garcia.
- Título: Full Stack Developer.
- Público: empresas/reclutadores + clientes freelance.
- Secciones V1: Hero, About, Projects, Contact.
- Contacto: email + GitHub.
- No LinkedIn.
- No CV descargable.
- Portfolio sin foto obligatoria en V1.
- Sin sonido.

## V1 histórico — 2026-09-11 — Dirección visual

- Dirección: Quiet Interactive.
- Minimalismo fuerte.
- Mucho espacio negativo.
- Una idea principal por viewport.
- Motion con propósito.
- Se descarta como dirección principal la estética Interface/OS/HUD.
- Se evitan patrones genéricos de portfolio IA.

## V1 histórico — 2026-09-11 — Theme

- Dark por defecto.
- Light opcional.
- Accents distintos según theme.
- Accent no modifica el background general.

## V1 histórico — 2026-09-11 — Selector de accent

- Seleccionar un color no cierra el panel.
- Se puede probar varios colores consecutivamente.
- Cierra al volver a pulsar Accent.
- Cierra al pulsar fuera.
- Cierra con Escape.

## V1 histórico — 2026-09-11 — Tecnología

Baseline inicial:
- Astro 7.3
- Tailwind CSS 4.3
- TypeScript strict
- pnpm

No agregar framework cliente por defecto.

## V1 histórico — 2026-09-11 — Governance y release

- H11 puede comenzar cuando H0–H10 estén cerrados y se cumplan los criterios pre-release aplicables de `docs/DONE.md`.
- Las validaciones dependientes del entorno público se repiten obligatoriamente en producción durante H11.
- `STATUS: DONE` sólo puede declararse después del deployment y las validaciones de producción.
- La matriz de browser support queda definida en `docs/ARCHITECTURE.md` antes de H3/H4.
- El cierre exige evidencia de QA y umbrales explícitos de accesibilidad y performance en producción.
- Toda excepción persistente requiere aceptación explícita del usuario.
- El footer es chrome/estructura auxiliar al final de Contact, no una quinta sección.

## V1 histórico — 2026-09-13 — H2 UX skeleton

- Flujo Hero -> About -> Projects -> Contact mediante scroll nativo, sin scroll snap ni scroll hijacking; Hero sin CTA principal.
- Projects usa tramos editoriales con un protagonista por vez y funciona con 1, 2 o más proyectos.
- Header desktop/notebook: identidad, navegación directa y Preferencias agrupadas; mobile/tablet estrecha: identidad y Menú.
- Contact incluye email visible con `mailto:`, GitHub, disponibilidad freelance y Copiar email como acción secundaria.
- Primera visita siempre en dark; la elección de theme persiste. Cada theme recuerda su último accent; defaults y valores visuales quedan para H3.
- ES en `/`, EN en `/en/`, PT en `/pt/`; la URL determina el idioma, sin redirección automática ni preferencia de idioma en `localStorage`.
- Los paneles son no modales, operables por teclado/touch y mantienen el selector de accent abierto al cambiar theme o elegir un color.
- El flujo UX fue aprobado para cerrar H2. Copy público, visual system, motion y selección definitiva de proyectos se resuelven en sus hitos posteriores.

## V1 histórico — 2026-09-13 — H3 elecciones de dirección

- Tipografía elegida para probar: Instrument Sans, sin familia secundaria.
- Hero estático: Concept A, con Ramiro Garcia como foco y sin recurso gráfico.
- Neutrales: dirección carbón/papel apenas cálida.
- Accents iniciales elegidos: naranja en dark y azul en light.
- Los valores cromáticos de H3 y el Hero estático aún requieren revisión visual y aprobación explícita antes del cierre del hito.

## V1 histórico — 2026-09-14 — H3 sistema visual aprobado parcialmente

- Ramiro aprobó la paleta neutral, Instrument Sans y el sistema completo de
  accents, incluidos los valores y defaults registrados en `docs/DESIGN.md`.
- El Hero estático requiere una última iteración de composición; H3 permanece
  abierto. No se agregan recursos gráficos ni motion.

## 2026-12-13 — Consentimiento y atribución del portfolio

Se adopta un modal con visitas y clics configurables, cierre sin guardar y revocación desde Cookies. Privacidad comparte controles y pie secundario. Se identifican las salidas de los proyectos excepto LingoHive con la fuente ramitadev. Ver DESIGN y ANALYTICS.
