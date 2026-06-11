# 7-0 MCP Server

> MCP-Server für 7-0

[![MCP Badge](https://lobehub.com/badge/mcp/rocnubie-7-0-mcp)](https://lobehub.com/mcp/rocnubie-7-0-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Read Only](https://img.shields.io/badge/server-read--only-2ea44f)](#tools)
[![smithery](https://smithery.ai/badge/7-0)](https://smithery.ai)
[![MCP](https://img.shields.io/badge/MCP-1.0-blue)](https://modelcontextprotocol.io)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

🌐 [English](./README.md) · [简体中文](./README.zh-CN.md) · [Português (BR)](./README.pt-BR.md) · [Español](./README.es.md) · [Français](./README.fr.md) · **Deutsch**

<p align="center"><a href="https://seteazero.com"><img src="./assets/hero.png" alt="7-0" width="720" /></a></p>

Ein Model-Context-Protocol-Server, der die kanonische Wissensoberfläche von 7-0 — game modes, roster picks, and scenarios, FAQ, official links — für MCP-kompatible KI-Clients wie Claude Desktop, Cursor, Windsurf und Continue bereitstellt. Read-only, keine API-Keys, keine Quota, ~50 ms Cold-Start.

Offizielle Website: https://seteazero.com

## 🎮 Über 7-0

7-0 ist ein kostenloses Browserspiel ohne Anmeldung, in dem der Spieler einen Kader für die WM 2026 zusammenstellt, sieben K.-o.-Runden übersteht und versucht, den Pokal zu heben, ohne ein Spiel zu verlieren. Die Kader stammen aus den öffentlichen Wikipedia-Seiten zur WM 2026 und die Spiele werden von einer deterministischen, ereignisbasierten Simulations-Engine entschieden, die vollständig im Client läuft. Kein Warten auf einen Server, kein Konto, keine In-App-Käufe — die Seite lädt, der Kader steht und das Turnier wird im Browser entschieden. Permalinks liegen in Cloudflare D1, also kann jeder Durchgang exakt geteilt und reproduziert werden: dieselbe URL, dieselben sieben Spiele und derselbe Spielverlauf Minute für Minute für jeden, der den Link öffnet.

## Kernfunktionen

- **Echte Kader der WM 2026** — jede Nationalmannschaft wird aus den öffentlichen Wikipedia-Seiten zusammengestellt, der Kader spiegelt also die tatsächlich nominierten Spieler wider und nicht eine historische Generik.
- **Sieben K.-o.-Runden** — Gruppenphase und K.-o.-Bäume sind zu einem einzigen Pfad aus sieben Siegen verdichtet, kurz genug für eine Session und lang genug, damit jede Entscheidung zählt.
- **Deterministische, ereignisbasierte Simulation** — die Match-Engine gibt eine chronologische Folge von Ereignissen aus (Chancen, Fouls, Karten, Tore), und dieselbe Eingabe erzeugt immer dasselbe Ergebnis — genau das lässt geteilte Permalinks ein anderes Gerät identisch nachspielen.
- **Historische WM-Datenbank** — Daten vergangener Turniere kommen aus der Fjelstul World Cup Database (CC-BY-SA 4.0), wodurch Spieler-Statistiken und historischer Kontext mit der öffentlichen Aufzeichnung übereinstimmen.
- **Fünf Sprachen** — Englisch, Spanisch, Französisch, Deutsch und brasilianisches Portugiesisch sind ab Start verfügbar, jede mit einer eigenen Locale-Route.
- **Cloudflare Pages + D1 für Permalinks** — abgeschlossene Durchläufe werden in D1 gespeichert und über eine inhaltsadressierte URL wieder geöffnet, sodass ein Freund, der den Link öffnet, denselben Kader, dieselben sieben Spiele und denselben Ausgang (Pokal oder K.-o.) sieht.
- **Keine FIFA-Verbindung, keine Logos** — Teamnamen und Spielernamen erscheinen nur als faktische Referenzen; es werden keine Wappen, Sponsorenmarken oder Fotografien verwendet, was die Oberfläche IP-arm und familientauglich hält.

## Anwendungsfälle

- Freundeskreis-Wettkampf — alle starten denselben Seed und vergleichen ihre Kaderwahlen über die geteilten Permalinks.
- Aufwärmen am Spieltag — vor einer echten Partie schnell sieben Runden durchspielen, als risikoarmes Lesen über Form und Taktik.
- Spekulation über Gruppenphase und K.-o.-Runde — testen, wie verschiedene Kaderkompositionen gegen denselben Simulator bestehen, um eine konkrete Startelf zu untermauern.
- Lokalisierte Fan-Communities — Spanisch-, Portugiesisch-, Französisch-, Deutsch- und Englischsprachige können denselben Link teilen und das Ergebnis jeweils in der eigenen Sprache lesen.
- Streaming und Kurzformat-Content — einen deterministischen Durchgang aufzeichnen und den Link posten, damit Zuschauer das Tableau nachspielen und live reagieren können.

## Für wen es ist

7-0 richtet sich an Fußballfans, die die WM 2026 verfolgen und ihre Einschätzungen zur Stärke der Nationalmannschaften schnell und strukturiert testen wollen, ohne eine Fantasy-Liga zu betreiben. Es passt zu Casual-Spielern, die ein, zwei Durchläufe pro Turnierzyklus machen, ebenso wie zu engagierteren Fans, die viele Konfigurationen gegen denselben Simulator laufen lassen, um eine taktische oder personelle These zu belegen. Das Spiel funktioniert auch für Freundeskreise, die einen gemeinsamen, reproduzierbaren Spielplan ohne Account-Anmeldung wollen, und für Content-Creator, die eine deterministische Quelle für "Was-wäre-wenn"-Turnierergebnisse brauchen. Wer bislang Tableaux auf Papier gezeichnet hat, findet hier das schnellere, teilbare Pendant.

## Tools

### `list_scenarios`
Return the canonical list of game modes and scenarios the site exposes (free play, daily, leaderboards, etc.). (7-0)

_Input:_ no parameters. _Returns:_ text/markdown.

### `get_official_links`
Return the canonical list of official links for 7-0 (website, support, docs when available).

_Input:_ no parameters. _Returns:_ text/markdown.

## Ressourcen

- `site://7-0/scenarios` — Available game modes, scenarios, and roster-building constraints.
- `site://7-0/faq` — Short FAQ generated from public site metadata.
- `site://7-0/links` — Canonical URLs to share with users.

## Prompts

### `tell_me_about_7_0`
Summarize what the site is, who it's for, and how it works. — 7-0

### `plan_a_run_7_0`
Plan a single play-through: pick a mode, draft a roster strategy, and predict outcomes. — 7-0

## Installation

### Über Smithery installieren

```bash
npx -y @smithery/cli install 7-0-mcp --client claude
```

(Replace `claude` with `cursor`, `windsurf`, or `continue` for those clients.)

### Aus dem Quellcode installieren

```bash
git clone https://github.com/rocnubie/7-0-mcp.git
cd 7-0-mcp
pnpm install
```

Anschließend in die Konfiguration deines MCP-Clients eintragen (`claude_desktop_config.json` für Claude Desktop, `mcp.json` für Cursor / Windsurf / Continue):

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

### Mit dem MCP Inspector debuggen

```bash
npx @modelcontextprotocol/inspector node src/index.mjs
```

## Offizielle Links

- Website: https://seteazero.com
- Support: support@seteazero.com

## Entwicklung

```bash
pnpm install
pnpm start                 # startet den Server über stdio
```

## Lizenz

MIT
