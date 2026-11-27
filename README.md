# Línea Justa v5.1

App de análisis deportivo (instalable). Muestra partidos, probabilidades, resultados y cuotas de muchas casas. **No es una casa de apuestas** y no garantiza aciertos.

## Qué lleva esta carpeta (sube TODO, incluidas las carpetas ocultas)
| Archivo / carpeta | Para qué sirve |
|---|---|
| `index.html`, `manifest.webmanifest`, `sw.js`, `icon-*.png`, `icon.svg` | La app |
| `firestore.rules` | Reglas de seguridad (se pegan en la consola de Firebase) |
| `.github/workflows/datos.yml` | Descarga las cuotas **todos los días a las 5:05 a. m. (Colombia)** |
| `.github/workflows/avisos.yml` | Revisa los partidos cada 5 minutos y envía los avisos |
| `scripts/` | Código que usan los dos procesos anteriores |
| `data/odds.json` | Cuotas del día (lo escribe `datos.yml`) |
| `package.json` | Dependencias de los avisos |
| `.nojekyll` | Hace que GitHub Pages publique más rápido |

> **Importante:** `.github` y `.nojekyll` empiezan con punto y muchos sistemas los ocultan. Si al subir no aparecen, crea los dos workflows a mano en GitHub: *Add file > Create new file*, escribe `.github/workflows/datos.yml` como nombre (al teclear la `/` se crea la carpeta) y pega el contenido. Repite con `avisos.yml`.

## Puesta en marcha
1. Crea un repositorio **propio para esta app** (no lo mezcles con otra) y sube todo a la raíz. Los archivos deben llamarse exactamente `index.html`, `icon-192.png`, `icon-512.png`, sin `_1`.
2. Settings > Pages > Deploy from a branch > `main` / root.
3. Firebase > Firestore Database > Reglas: pega `firestore.rules` y publica.
4. GitHub > Settings > Secrets and variables > Actions > New repository secret:
   - `FIREBASE_SERVICE_ACCOUNT`: contenido completo del `.json` de la cuenta de servicio. Nunca lo subas al repositorio.
   - `ODDS_API_KEY`: clave gratuita de the-odds-api.com.
5. GitHub > Actions > ejecuta a mano **datos** y **avisos** (Run workflow). Deben terminar en verde.
6. Abre la app > pestaña Avisos > «Activar avisos con la app cerrada».

## Cómo comprobar que todo funciona
- En la app, la línea de estado de Partidos debe decir «Actualizado · hora» y, al final, «cuotas del servidor: fecha». Si dice «sin cuotas diarias del servidor», falta correr **datos** o el secreto `ODDS_API_KEY`.
- En GitHub > Actions, **datos** debe verse con una ejecución diaria a las 5:05 a. m. y un commit «cuotas del día».
- Si un proceso falla, el registro dice por qué en español (por ejemplo, «Falta el secreto ODDS_API_KEY»).

## Qué se corrigió en v5.1
- **Error «Sin conexión con la fuente» con listas vacías:** todo el proceso de carga estaba dentro de un solo `try`. Cualquier fallo (ESPN, o un `data/odds.json` con forma inesperada, o un error al dibujar) mostraba el mismo mensaje falso y dejaba la pantalla vacía. Ahora cada etapa está aislada: las cuotas del servidor se validan y, si fallan, los partidos se muestran igual.
- **Mensajes reales:** la línea de estado dice qué pasó («ESPN no respondió · 38 ligas con error (motivo)», «Sin internet», «Error al mostrar los datos»).
- **ESPN más tolerante:** máximo 6 peticiones a la vez (antes 38 juntas con un límite de 9 s), un reintento, y si rechaza el rango de fechas se pide el marcador de hoy sin parámetros. Acepta los dos formatos de cuotas de ESPN.
- **Datos guardados:** si no hay conexión al abrir, se muestran los últimos datos con su hora.
- **Faltaban archivos:** se incluyen `.github/workflows/datos.yml`, `.github/workflows/avisos.yml`, `scripts/fetch-odds.mjs`, `scripts/avisos.mjs`, `data/odds.json` y `.nojekyll` (con el punto).
- **Aviso de prueba:** ahora usa el service worker (en Android `new Notification` falla).
- **Aplazados:** aparecen como «Aplazado» en próximos partidos.
- **Caché:** el service worker sube a v6 para que todos reciban la versión nueva.

## Límites
- GitHub puede retrasar los procesos programados y los pausa tras 60 días sin actividad en el repositorio.
- Fuente de partidos: API pública de ESPN (no oficial). Cuotas de muchas casas: The Odds API (regiones disponibles según su plan); «todas las casas del mundo» no existe en ninguna API.
- «Mayor valor» es una ventaja estimada, no un acierto asegurado.
- iPhone: la app debe estar instalada en la pantalla de inicio (iOS 16.4 o superior).

## Escudos
Diseños propios con los colores de cada club, no los oficiales.

## Juego responsable
Solo mayores de 18. Apuesta únicamente dinero que puedas perder.
