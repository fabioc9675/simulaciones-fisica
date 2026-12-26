# Simulaciones de física: página web

Página con simulaciones de física hechas por estudiantes de la Universidad de Antioquia (Medellín, Colombia). Se despliega como página estática en GitHub Pages.

- **Página:** https://fabioc9675.github.io/simulaciones-fisica
- **Código y documentos de las simulaciones:** https://github.com/fabioc9675/PhysicsSimulators

*English summary: this repository contains the web page (React) and [PhysicsSimulators](https://github.com/fabioc9675/PhysicsSimulators) contains the simulations (p5.js), their theory and their activities. Both are public. The steps below explain how to run the page on your computer, how to publish your own copy and how to add a simulation. The main branch is `main`; the page reads the simulations from the branch `devFabian`.*

La rama principal es `main`. La página lee las simulaciones desde la rama `devFabian`, donde se suben primero los cambios.

## 1. Usar las simulaciones

No hay que instalar nada: abra la página, elija una simulación y use los controles. El código se puede cambiar en el panel izquierdo y la simulación se reinicia en un segundo. Los cambios solo quedan en su navegador.

## 2. Ejecutar la página en su computador

Necesita [Git](https://git-scm.com), [Node.js](https://nodejs.org) (probado con la versión 16) y conexión a internet, porque la página lee las simulaciones desde GitHub.

```bash
git clone https://github.com/fabioc9675/simulaciones-fisica.git
cd simulaciones-fisica/physim
npm ci
npm start
```

La página abre en http://localhost:3000/simulaciones-fisica/. Los avisos (*warnings*) de la instalación no impiden que funcione.

## 3. Publicar su propia copia

1. En GitHub, haga un *fork* de los dos repositorios, `simulaciones-fisica` y `PhysicsSimulators`, **con los mismos nombres**. Desmarque la opción *Copy the default branch only* para que se copie la rama `devFabian`.
2. Descargue su copia:

   ```bash
   git clone https://github.com/SU-USUARIO/simulaciones-fisica.git
   cd simulaciones-fisica/physim
   npm ci
   ```

3. Reemplace `fabioc9675` por su usuario de GitHub en estos tres archivos:
   - `package.json` (dirección de la página)
   - `src/data/data.json` (direcciones de las simulaciones)
   - `src/components/MainInfo.js` (enlace al repositorio)
4. En `src/components/MainView.js`, quite o cambie el identificador de Google Analytics (`UA-...`), que es el de la página original.
5. Guarde los cambios en su repositorio (`git add`, `git commit`, `git push`) y publique:

   ```bash
   npm run deploy
   ```

6. En GitHub, en *Settings → Pages*, elija la rama `gh-pages`. La página queda en `https://SU-USUARIO.github.io/simulaciones-fisica`.

Si cambia el nombre del repositorio, cambie también `/simulaciones-fisica` en `package.json`, `src/data/data.json`, `src/App.js` y `src/components/SimFrame.js`.

Algunas simulaciones cargan imágenes o sonidos con la dirección completa del repositorio original. Siguen funcionando, pero para tener una copia independiente hay que cambiar esas direcciones en su `sketch.js`.

## 4. Agregar una simulación

1. Suba la carpeta del proyecto a `PhysicsSimulators`, como se explica en [su README](https://github.com/fabioc9675/PhysicsSimulators/tree/devFabian#readme).
2. Copie el ícono en `physim/public/resources/logos/`.
3. En `physim/src/data/data.json`, copie el bloque de otra simulación y cambie la clave, la ruta (`path`, solo letras, números y guion bajo), el título, las direcciones, los autores, el resumen y el ícono.
4. En `physim/src/App.js`, copie un bloque `<Route>` y ponga la clave nueva.
5. En `physim/src/simulations/`, agregue la tarjeta en el archivo del área (`sim.mechanics.js`, `sim.electro.js`, `sim.waves.js`, `sim.termo.js` o `sim.modern.js`).
6. Pruebe con `npm start` y publique con `npm run deploy`.

## Cómo está organizada

| Ruta en `physim/` | Contenido |
|---|---|
| `src/data/data.json` | Lista de simulaciones |
| `src/App.js` | Rutas de la página |
| `src/simulations/` | Tarjetas de cada área |
| `src/components/SimFrame.js` | Editor y ejecución de la simulación |
| `scripts/direct-links.js` | Crea los enlaces directos al compilar |

## Créditos y licencia

Los autores de cada simulación aparecen en la página.

- **Código de la página:** licencia [MIT](LICENSE).
- **Simulaciones y documentos:** están en [PhysicsSimulators](https://github.com/fabioc9675/PhysicsSimulators), con licencia MIT para el código y CC BY 4.0 para los documentos.

Estas licencias no cubren el material de terceros, que conserva la suya: la librería grafica.js (LGPL-3.0), los logos de la Universidad de Antioquia y las imágenes tomadas de otras fuentes.

*License: code under MIT. Third-party material (libraries, logos and images from other sources) keeps its own license.*
