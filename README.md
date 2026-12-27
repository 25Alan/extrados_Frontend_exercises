# Ejercicios de frontend – Capacitación Extrados

Cuatro ejercicios que hice en marzo de 2023 durante la capacitación de la empresa Extrados. Son **prácticas de aprendizaje**, no productos terminados: con ellos practiqué manipulación del DOM, `fetch`, `localStorage`, Express con plantillas Pug y mi primer uso de Bootstrap 5.

En 2026 hice una revisión corta: saqué `node_modules` del repositorio, corregí errores chicos y reescribí este README. El diseño y la estructura siguen siendo los de 2023.

| Carpeta | Qué es | Tecnologías |
| --- | --- | --- |
| [`Form`](./Form) | Formulario de consultas con registro en una lista | HTML, CSS, JavaScript, `localStorage` |
| [`bootstrap_Draft`](./bootstrap_Draft) | Buscador y listado de Pokémon | HTML, JavaScript (módulos ES), Bootstrap 5, PokéAPI |
| [`form_Pug`](./form_Pug) | El formulario en Pug, más una calculadora y un listado de Pokémon | Node.js, Express 4, Pug, Bootstrap 5, PokéAPI |
| [`gameLoteriaBingo`](./gameLoteriaBingo) | Juego de lotería con cartones al azar | HTML, CSS, JavaScript, Bootstrap 5 |

## Cómo ejecutarlos

Hace falta [Node.js](https://nodejs.org) (probado con la versión 24) y conexión a internet: Bootstrap y Font Awesome se cargan desde un CDN y los datos de Pokémon vienen de [PokéAPI](https://pokeapi.co).

### Form, bootstrap_Draft y gameLoteriaBingo

Son páginas estáticas. Conviene abrirlas con un servidor local, porque algunas usan módulos de JavaScript y el navegador los bloquea al abrir el archivo directamente. Desde la raíz del repositorio:

```bash
npx http-server -p 8080
```

- Formulario: <http://localhost:8080/Form/index.html>
- Pokémon: <http://localhost:8080/bootstrap_Draft/index.html>
- Lotería: <http://localhost:8080/gameLoteriaBingo/index.html>

### form_Pug

```bash
cd form_Pug
npm ci
npm start
```

Queda en <http://localhost:3000>. El puerto se puede cambiar con la variable de entorno `PORT`.

| Ruta | Página |
| --- | --- |
| `/` | Formulario |
| `/query_log` | Consultas guardadas |
| `/contact` | Contacto (sin contenido) |
| `/calc` | Calculadora |
| `/apiPockemon` | Listado de Pokémon |

## Los ejercicios

### Form

Formulario de consultas que guarda cada envío y lo muestra en otra página.

- Guarda las consultas en `localStorage`.
- Marca si el nombre y el apellido están completos.
- La página *Inquiries* lista las consultas y permite filtrarlas por texto.
- Tiene modo oscuro y claro en la página del formulario, y animaciones CSS en el menú.

**Pendiente**

- CRUD de la lista: el doble clic quita una consulta de la pantalla, pero no de `localStorage`, y vuelve al recargar.
- Guardar la opción HTML/CSS y exigir que se elija un turno.
- Contenido de la página de contacto.
- Que el modo claro funcione en todas las páginas, y mejorar sus colores.

### bootstrap_Draft

Ejercicio de clonación de una página de Pokémon con Bootstrap 5.

- Búsqueda por nombre con autocompletado (`datalist`).
- Ficha con imagen, tipo, altura y peso.
- Listado paginado, con cantidad por página configurable.

**Pendiente**

- El filtro por tipo, peso y altura: el selector se ve, pero todavía no hace nada.
- Avisar cuando el Pokémon buscado no existe.

### form_Pug

El ejercicio `Form` pasado a plantillas Pug y servido con Express, con dos prácticas más:

- **Calculadora:** suma, resta, multiplicación y división; lee los valores con el evento `input`.
- **Listado de Pokémon:** tabla paginada con límite por página.

**Pendiente**

- Los mismos puntos de `Form`.
- Avisar al dividir por cero (hoy muestra `Infinity`).
- Actualizar dependencias: son versiones de 2023 y `npm audit` informa vulnerabilidades. Está pensado para uso local, no para publicarlo.

### gameLoteriaBingo

Se elige la cantidad de jugadores y cada uno recibe un cartón de 15 números al azar. El botón saca números del 1 al 90 sin repetir, los marca en los cartones y anuncia al ganador.

**Pendiente**

- Limitar la cantidad de jugadores.
- Reiniciar la partida sin recargar la página.
- Contemplar empates: hoy se anuncia un solo ganador.
- Mejorar el diseño del cartel de ganador.

## Autor

Alan Romero – [@25Alan](https://github.com/25Alan)
