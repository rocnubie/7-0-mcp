# 7-0 MCP Server

> Servidor MCP para 7-0

[![MCP Badge](https://lobehub.com/badge/mcp/rocnubie-7-0-mcp)](https://lobehub.com/mcp/rocnubie-7-0-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Read Only](https://img.shields.io/badge/server-read--only-2ea44f)](#tools)
[![smithery](https://smithery.ai/badge/7-0)](https://smithery.ai)
[![MCP](https://img.shields.io/badge/MCP-1.0-blue)](https://modelcontextprotocol.io)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

🌐 [English](./README.md) · [简体中文](./README.zh-CN.md) · [Português (BR)](./README.pt-BR.md) · **Español** · [Français](./README.fr.md) · [Deutsch](./README.de.md)

<p align="center"><a href="https://seteazero.com"><img src="./assets/hero.png" alt="7-0" width="720" /></a></p>

Servidor Model Context Protocol que expone la superficie canónica de conocimiento de 7-0 — game modes, roster picks, and scenarios, FAQ, official links — a clientes de IA compatibles con MCP como Claude Desktop, Cursor, Windsurf y Continue. Solo lectura, sin API keys, sin cuota, ~50 ms de arranque en frío.

Sitio oficial: https://seteazero.com

## 🎮 Acerca de 7-0

7-0 es un juego gratuito y sin registro que se juega en el navegador: el jugador arma una selección para el Mundial de 2026, supera siete rondas eliminatorias e intenta levantar la copa sin perder un solo partido. La convocatoria sale de las páginas públicas de Wikipedia para el Mundial 2026 y los partidos se resuelven con un motor de simulación determinista basado en eventos que corre por completo en el cliente. No hay espera de servidor, no hay cuenta que crear, no hay compras dentro de la aplicación: la página carga, se arma la selección y el torneo se decide en el navegador. Los permalinks se guardan en Cloudflare D1, así que cualquier corrida puede compartirse y reproducirse con exactitud: la misma URL, los mismos siete partidos y la misma narración minuto a minuto para todo el que abra el enlace.

## Funciones principales

- **Plantillas reales del Mundial 2026** — cada selección se monta a partir de las páginas públicas de Wikipedia, así que la lista de jugadores refleja a los futbolistas convocados de verdad y no un genérico histórico.
- **Eliminatoria de siete rondas** — la fase de grupos y las llaves se condensan en un único camino de siete victorias, lo suficientemente corto para resolverlo de una sentada y lo suficientemente largo para que cada elección pese.
- **Simulación determinista basada en eventos** — el motor de partido emite una secuencia cronológica de eventos (ocasiones, faltas, tarjetas, goles) y la misma entrada siempre produce el mismo resultado, que es justamente lo que permite que los permalinks compartidos reproduzcan partido idéntico para otra persona.
- **Base de datos histórica de Mundiales** — los datos de torneos pasados vienen de la Fjelstul World Cup Database (CC-BY-SA 4.0), lo que mantiene las estadísticas de jugadores y el contexto histórico alineados con el registro público.
- **Cinco idiomas** — inglés, español, francés, alemán y portugués de Brasil salen desde el lanzamiento; cada idioma se sirve desde su propia ruta con prefijo de locale.
- **Cloudflare Pages + D1 para permalinks** — las corridas terminadas se guardan en D1 y se reabren mediante una URL direccionada por contenido, así que un amigo que abra el enlace ve la misma plantilla, los mismos siete partidos y el mismo desenlace (copa o eliminación).
- **Sin vínculo con la FIFA, sin logos** — los nombres de selecciones y jugadores aparecen como referencias factuales; no se usan escudos, marcas de patrocinador ni fotografías, lo que mantiene la interfaz ligera en propiedad intelectual y apta para todos los públicos.

## Casos de uso

- Competición entre amigos con la misma semilla — todos juegan el mismo torneo y comparan sus elecciones a través de los permalinks compartidos.
- Calentamiento de día de partido — una corrida rápida de siete rondas antes de un partido real, como un ensayo de bajo riesgo sobre forma y planteamiento.
- Análisis de fase de grupos y eliminatorias — probar cómo se comportan distintas composiciones contra el mismo simulador para defender un once titular concreto.
- Comunidades de aficionados localizadas — quienes hablan español, portugués, francés, alemán e inglés pueden compartir el mismo enlace y leer el resultado cada uno en su idioma.
- Contenido para streaming y vídeos cortos — grabar una corrida determinista y publicar el enlace para que la audiencia replique el cuadro y reaccione en directo.

## Para quién es

7-0 está pensado para aficionados al fútbol que siguen el Mundial de 2026 y quieren una forma rápida y estructurada de poner a prueba sus pronósticos sobre la fuerza de las selecciones sin montar una liga fantasy. Encaja con quien juega una o dos veces durante el ciclo del torneo y también con los más implicados, que repiten muchas configuraciones contra el mismo simulador para sostener un punto táctico o de selección. El juego también sirve a grupos de amigos que quieren un cuadro compartido y reproducible sin abrir cuentas, y a creadores de contenido que necesitan una fuente determinista de "qué pasaría si" para resultados de torneo. Cualquiera que antes dibujaba llaves en papel encuentra aquí un equivalente más rápido y compartible.

## Herramientas

### `list_scenarios`
Return the canonical list of game modes and scenarios the site exposes (free play, daily, leaderboards, etc.). (7-0)

_Input:_ no parameters. _Returns:_ text/markdown.

### `get_official_links`
Return the canonical list of official links for 7-0 (website, support, docs when available).

_Input:_ no parameters. _Returns:_ text/markdown.

## Recursos

- `site://7-0/scenarios` — Available game modes, scenarios, and roster-building constraints.
- `site://7-0/faq` — Short FAQ generated from public site metadata.
- `site://7-0/links` — Canonical URLs to share with users.

## Prompts

### `tell_me_about_7_0`
Summarize what the site is, who it's for, and how it works. — 7-0

### `plan_a_run_7_0`
Plan a single play-through: pick a mode, draft a roster strategy, and predict outcomes. — 7-0

## Instalación

### Instalar con Smithery

```bash
npx -y @smithery/cli install 7-0-mcp --client claude
```

(Replace `claude` with `cursor`, `windsurf`, or `continue` for those clients.)

### Instalar desde el código fuente

```bash
git clone https://github.com/rocnubie/7-0-mcp.git
cd 7-0-mcp
pnpm install
```

Después agrega esto a la configuración de tu cliente MCP (`claude_desktop_config.json` para Claude Desktop, `mcp.json` para Cursor / Windsurf / Continue):

```json
{
  "mcpServers": {
    "7-0-mcp": {
      "command": "node",
      "args": [
        "/absolute/path/to/7-0-mcp/src/index.mjs"
      ]
    }
  }
}
```

### Depurar con MCP Inspector

```bash
npx @modelcontextprotocol/inspector node src/index.mjs
```

## Enlaces oficiales

- Website: https://seteazero.com
- Support: support@seteazero.com

## Desarrollo

```bash
pnpm install
pnpm start                 # ejecuta el servidor por stdio
```

## Licencia

MIT
