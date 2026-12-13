# Integración del portfolio con WebAdmin

`ramita.dev` es la referencia visual. El portal público de `webadmin.ramita.dev` adapta header, footer, tipografía, iconografía y controles de apariencia e idioma. Cada proyecto mantiene su implementación, dependencias, recursos y despliegues. La administración privada de WebAdmin queda fuera de la integración y conserva el español.

## Cookie funcional v1

- Nombre `__Secure-ramita-prefs`.
- Atributos `Domain=ramita.dev; Path=/; Secure; SameSite=Lax; Max-Age=15552000` (180 días).
- Valor `encodeURIComponent(JSON.stringify(preferencias))`. La clave `v` es obligatoria y vale `1`. Los cuatro campos de preferencias son opcionales. La lectura acepta únicamente valores exactos de la tabla, descarta los demás campos e ignora valores codificados de más de 256 caracteres. Ante versiones futuras o más de una cookie con ese nombre, el portfolio usa el respaldo local y evita sobrescribir la cookie.
- La cookie admite lectura y escritura desde JavaScript bajo HTTPS. Su dominio incluye los subdominios de `ramita.dev`. Su contenido se limita a los campos de esta tabla y queda fuera de sesiones, credenciales, datos personales, tokens de seguimiento, consentimientos y telemetría.

| Campo | Valores aceptados |
| --- | --- |
| `theme` | `light` (predeterminado), `dark` |
| `lightAccent` | `light-green` (`#176844`, predeterminado), `light-blue` (`#1C57BE`), `light-red` (`#B23B35`), `light-violet` (`#6D42AA`), `light-black` (`#202421`) |
| `darkAccent` | `dark-orange` (`#FF9B58`, predeterminado), `dark-blue` (`#78CFFC`), `dark-fuchsia` (`#F58ACD`), `dark-lime` (`#C4E773`), `dark-white` (`#F1F0EC`) |
| `locale` | `es`, `en`, `pt`, `fr`, `ja` |

Ejemplo de JSON antes de codificar.

```json
{"v":1,"theme":"dark","lightAccent":"light-blue","darkAccent":"dark-fuchsia","locale":"en"}
```

## Lectura, escritura y migración

1. Para cada campo de apariencia, aplicar la preferencia válida de la cookie, después la local válida y por último el valor predeterminado. El portfolio lee antes del primer pintado y vuelve a leer al recuperar una pestaña visible o una página desde la caché del historial.
2. El portfolio conserva `ramita-theme`, `ramita-accent-light` y `ramita-accent-dark` en `localStorage`. La primera migración exitosa completa solo los campos que carecen de valor válido en la cookie. `ramita-prefs-migrated-v1` registra localmente la migración completada. Los valores de apariencia de la cookie se guardan también como respaldo local. Borrar o vencer la cookie después de la migración permite seguir usando ese respaldo y la restaura una nueva elección explícita.
3. Ante una elección, releer la cookie, cambiar el campo elegido y conservar las otras elecciones válidas. El portfolio puede completar campos de apariencia ausentes con su respaldo local. El plazo se fija en cada escritura por migración o elección. Una lectura por sí sola mantiene el vencimiento. El navegador puede acortar la persistencia o bloquearla. Fuera de `https://ramita.dev`, el portfolio usa su almacenamiento habitual de apariencia.
4. El portfolio sirve `es` en `/`, `en` en `/en/`, `pt` en `/pt/`, `fr` en `/fr/` y `ja` en `/ja/`. La URL determina el contenido, incluso si existe otra elección en la cookie. Seleccionar un idioma guarda `locale` y sigue la navegación existente. El portal definirá posteriormente su idioma inicial, incluyendo un valor configurable por web, y conservará la URL de seguimiento y su fragmento al aplicar preferencias.

## Evolución y verificación

En la próxima adaptación visual del header público, usar etiquetas de navegación sin prefijos numéricos, según el ajuste del portfolio del 2026-11-29. Las tarjetas de Servicios, el carrusel y los comparadores pertenecen al contenido del portfolio.

Al cambiar el portfolio, identificar si el ajuste afecta los recursos visuales replicados o los valores del contrato. Adaptar el portal mediante un cambio explícito en WebAdmin. Mantener los identificadores cuando el ajuste sea visual. Para un cambio incompatible, documentar la versión y cómo se conservan las preferencias anteriores, preparar lectores compatibles en ambos proyectos y luego habilitar los nuevos escritores.

Verificar la lectura bidireccional en HTTPS con un navegador aislado, la migración sin sobrescritura, la independencia de los dos colores, las rutas del portfolio, las diez variantes visuales y los cinco idiomas. En el portal, comprobar además el enlace de seguimiento, la CSP, las cabeceras de privacidad y el alcance público de los estilos.

## Alcance del cambio del 2026-12-13

El modal de estadísticas y las campañas de proyectos corresponden al portfolio. Se conserva el contrato de preferencias v1. El portal puede heredar el tono secundario de los enlaces utilitarios del pie sin incorporar Analytics ni compartir consentimientos.
