# 7-0 MCP Server

> Serveur MCP pour 7-0

[![MCP Badge](https://lobehub.com/badge/mcp/rocnubie-7-0-mcp)](https://lobehub.com/mcp/rocnubie-7-0-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Read Only](https://img.shields.io/badge/server-read--only-2ea44f)](#tools)
[![smithery](https://smithery.ai/badge/7-0)](https://smithery.ai)
[![MCP](https://img.shields.io/badge/MCP-1.0-blue)](https://modelcontextprotocol.io)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

🌐 [English](./README.md) · [简体中文](./README.zh-CN.md) · [Português (BR)](./README.pt-BR.md) · [Español](./README.es.md) · **Français** · [Deutsch](./README.de.md)

<p align="center"><a href="https://seteazero.com"><img src="./assets/hero.png" alt="7-0" width="720" /></a></p>

Serveur Model Context Protocol qui expose la surface de connaissance canonique de 7-0 — game modes, roster picks, and scenarios, FAQ, official links — aux clients IA compatibles MCP comme Claude Desktop, Cursor, Windsurf et Continue. Lecture seule, sans clés API, sans quota, démarrage à froid en ~50 ms.

Site officiel: https://seteazero.com

## 🎮 À propos de 7-0

7-0 est un jeu gratuit, sans inscription, jouable dans le navigateur : le joueur compose une sélection pour la Coupe du monde 2026, franchit sept tours à élimination directe et tente de soulever le trophée sans concéder un seul match. La feuille de match s'appuie sur les pages publiques Wikipedia de la Coupe 2026 et les rencontres sont décidées par un moteur de simulation déterministe basé sur des événements, qui tourne entièrement côté client. Pas d'attente serveur, pas de compte à créer, pas d'achat dans l'application : la page se charge, l'équipe est alignée et le tournoi se joue dans le navigateur. Les permaliens sont stockés dans Cloudflare D1, donc toute partie peut être partagée et rejouée à l'identique : la même URL, les mêmes sept rencontres et le même récit minute par minute pour quiconque ouvre le lien.

## Fonctionnalités principales

- **Listes réelles de la Coupe 2026** — chaque sélection est constituée à partir des pages publiques Wikipedia, donc l'effectif reflète les joueurs réellement convoqués et non un échantillon historique générique.
- **Phase à élimination directe sur sept tours** — la phase de groupes et le tableau final sont condensés en un unique chemin de sept victoires, assez court pour être bouclé en une seule session et assez long pour que chaque choix pèse.
- **Simulation déterministe à base d'événements** — le moteur de match produit une séquence chronologique d'événements (occasions, fautes, cartons, buts) et la même entrée produit toujours le même résultat, ce qui permet aux permaliens partagés de rejouer exactement la même partie pour quelqu'un d'autre.
- **Base de données historique des Coupes** — les données des éditions passées proviennent de la Fjelstul World Cup Database (CC-BY-SA 4.0), ce qui aligne les statistiques de joueurs et le contexte historique sur le registre public.
- **Cinq langues** — anglais, espagnol, français, allemand et portugais brésilien sont disponibles dès le lancement, chacune servie par sa propre route préfixée par la locale.
- **Cloudflare Pages + D1 pour les permaliens** — les parties terminées sont enregistrées dans D1 et se rouvrent via une URL adressée par contenu, donc un ami qui ouvre le lien voit la même composition, les mêmes sept matches et le même dénouement (trophée ou élimination).
- **Aucune affiliation à la FIFA, aucun logo** — les noms d'équipes et de joueurs apparaissent comme des références factuelles ; aucun blason, marque de sponsor ou photographie n'est utilisé, ce qui maintient l'interface légère en propriété intellectuelle et adaptée à tous les publics.

## Cas d'usage

- Compétition entre amis avec la même seed — tout le monde joue le même tournoi et compare ses choix d'équipe via les permaliens partagés.
- Échauffement de jour de match — une partie rapide de sept tours avant un vrai match, comme une lecture peu risquée sur la forme et la tactique.
- Spéculation sur la phase de groupes et le tableau — tester comment différentes compositions tiennent face au même simulateur pour défendre un onze de départ précis.
- Communautés de supporters localisées — les hispanophones, lusophones, francophones, germanophones et anglophones peuvent partager le même lien et lire le résultat chacun dans sa langue.
- Contenu streaming et formats courts — enregistrer une partie déterministe et publier le lien pour que le public reproduise le tableau et réagisse en direct.

## Pour qui

7-0 s'adresse aux fans de football qui suivent la Coupe du monde 2026 et veulent une manière rapide et structurée de tester leurs pronostics sur la force des sélections sans monter de ligue fantasy. Il convient à ceux qui jouent une ou deux fois sur le cycle du tournoi comme aux plus investis, qui enchaînent les configurations sur le même simulateur pour défendre un point tactique ou de sélection. Le jeu fonctionne aussi pour les groupes d'amis qui veulent un tableau partagé et reproductible sans créer de comptes, et pour les créateurs de contenu qui ont besoin d'une source déterministe de "et si" pour des résultats de tournoi. Pour quiconque dessinait jusqu'ici ses tableaux sur papier, c'est l'équivalent plus rapide et partageable.

## Outils

### `list_scenarios`
Return the canonical list of game modes and scenarios the site exposes (free play, daily, leaderboards, etc.). (7-0)

_Input:_ no parameters. _Returns:_ text/markdown.

### `get_official_links`
Return the canonical list of official links for 7-0 (website, support, docs when available).

_Input:_ no parameters. _Returns:_ text/markdown.

## Ressources

- `site://7-0/scenarios` — Available game modes, scenarios, and roster-building constraints.
- `site://7-0/faq` — Short FAQ generated from public site metadata.
- `site://7-0/links` — Canonical URLs to share with users.

## Prompts

### `tell_me_about_7_0`
Summarize what the site is, who it's for, and how it works. — 7-0

### `plan_a_run_7_0`
Plan a single play-through: pick a mode, draft a roster strategy, and predict outcomes. — 7-0

## Installation

### Installer via Smithery

```bash
npx -y @smithery/cli install 7-0-mcp --client claude
```

(Replace `claude` with `cursor`, `windsurf`, or `continue` for those clients.)

### Installer depuis les sources

```bash
git clone https://github.com/rocnubie/7-0-mcp.git
cd 7-0-mcp
pnpm install
```

Ensuite, ajoutez ceci à la configuration de votre client MCP (`claude_desktop_config.json` pour Claude Desktop, `mcp.json` pour Cursor / Windsurf / Continue) :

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

### Déboguer avec MCP Inspector

```bash
npx @modelcontextprotocol/inspector node src/index.mjs
```

## Liens officiels

- Website: https://seteazero.com
- Support: support@seteazero.com

## Développement

```bash
pnpm install
pnpm start                 # lance le serveur via stdio
```

## Licence

MIT
