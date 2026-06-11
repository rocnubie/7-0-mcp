# 7-0 MCP Server

> Servidor MCP para 7-0

[![MCP Badge](https://lobehub.com/badge/mcp/rocnubie-7-0-mcp)](https://lobehub.com/mcp/rocnubie-7-0-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)
[![Read Only](https://img.shields.io/badge/server-read--only-2ea44f)](#tools)
[![smithery](https://smithery.ai/badge/7-0)](https://smithery.ai)
[![MCP](https://img.shields.io/badge/MCP-1.0-blue)](https://modelcontextprotocol.io)
[![Node](https://img.shields.io/badge/node-%3E%3D18-339933?logo=node.js&logoColor=white)](https://nodejs.org)

🌐 [English](./README.md) · [简体中文](./README.zh-CN.md) · **Português (BR)** · [Español](./README.es.md) · [Français](./README.fr.md) · [Deutsch](./README.de.md)

<p align="center"><a href="https://seteazero.com"><img src="./assets/hero.png" alt="7-0" width="720" /></a></p>

Servidor Model Context Protocol que expõe a superfície canônica de conhecimento de 7-0 — game modes, roster picks, and scenarios, FAQ, official links — para clientes de IA compatíveis com MCP, como Claude Desktop, Cursor, Windsurf e Continue. Somente leitura, sem chaves de API, sem cota, ~50 ms de cold start.

Site oficial: https://seteazero.com

## 🎮 Sobre 7-0

7-0 é um jogo gratuito e sem cadastro, jogado no navegador, em que o jogador monta uma seleção para a Copa do Mundo de 2026, supera sete rodadas eliminatórias e tenta levantar a taça sem perder nenhuma partida. As convocações vêm das páginas públicas da Wikipedia para a Copa de 2026 e as partidas são decididas por um motor de simulação determinístico baseado em eventos que roda inteiramente no cliente. Não tem espera de servidor, não tem conta para criar, não tem compra dentro do jogo — a página carrega, a seleção é escalada e o torneio se resolve no navegador. Os permalinks ficam guardados no Cloudflare D1, então qualquer corrida pode ser compartilhada e reproduzida com exatidão: a mesma URL, as mesmas sete partidas e a mesma narrativa minuto a minuto para todo mundo que abrir o link.

## Principais recursos

- **Convocações reais da Copa de 2026** — cada seleção é montada a partir das páginas públicas da Wikipedia, então a lista de jogadores reflete os atletas efetivamente convocados, não um genérico histórico.
- **Mata-mata de sete rodadas** — fase de grupos e eliminatórias colapsam em um único caminho de sete vitórias, curto o bastante para resolver em uma sessão e longo o bastante para cada escolha pesar.
- **Simulação determinística baseada em eventos** — o motor de partida emite uma sequência cronológica de eventos (chances, faltas, cartões, gols) e a mesma entrada sempre produz o mesmo resultado, que é justamente o que faz cada permalink reproduzir o jogo idêntico para outra pessoa.
- **Banco histórico de Copas** — dados das edições anteriores vêm do Fjelstul World Cup Database (CC-BY-SA 4.0), o que mantém as estatísticas de jogadores e o contexto histórico alinhados com o registro público.
- **Cinco idiomas** — inglês, espanhol, francês, alemão e português brasileiro saem no lançamento, cada um servido pela própria rota com prefixo de locale.
- **Cloudflare Pages + D1 para permalinks** — corridas finalizadas são gravadas no D1 e reabrem por uma URL endereçada por conteúdo, então o amigo que abrir o link vê o mesmo elenco, as mesmas sete partidas e o mesmo desfecho (taça ou eliminação).
- **Sem vínculo com a FIFA, sem logos** — nomes de seleções e jogadores aparecem como referências factuais; não há escudos, marcas de patrocínio ou fotos, mantendo a interface leve em propriedade intelectual e adequada para todos os públicos.

## Casos de uso

- Competição entre amigos com a mesma seed — todo mundo joga o mesmo torneio e compara as escolhas pelos permalinks compartilhados.
- Esquenta de dia de jogo — uma corrida rápida de sete rodadas antes de uma partida real como um aquecimento de baixo risco sobre forma e tática.
- Discussão de fase de grupos e eliminatórias — testar como diferentes composições se saem contra o mesmo simulador para sustentar um time titular.
- Comunidades de torcedores localizadas — falantes de espanhol, português, francês, alemão e inglês podem compartilhar o mesmo link e ler o resultado cada um no próprio idioma.
- Conteúdo para streaming e clips — gravar uma corrida determinística e postar o link para que o público reproduza o chaveamento e reaja em conjunto.

## Para quem é

7-0 é para torcedores de futebol que acompanham a Copa do Mundo de 2026 e querem um jeito rápido e estruturado de testar palpites sobre a força das seleções sem montar liga de fantasy. Atende quem joga uma ou duas vezes durante o ciclo do torneio e também os mais envolvidos, que rodam muitas configurações no mesmo simulador para argumentar por um time titular específico. O jogo também funciona para grupos de amigos que querem um chaveamento compartilhado e reproduzível sem criar conta, e para criadores de conteúdo que precisam de uma fonte determinística de "e se" para resultados de torneio. Para quem antes rabiscava chaves no papel, este é o equivalente mais rápido e compartilhável.

## Ferramentas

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

## Instalação

### Instalar via Smithery

```bash
npx -y @smithery/cli install 7-0-mcp --client claude
```

(Replace `claude` with `cursor`, `windsurf`, or `continue` for those clients.)

### Instalar do código-fonte

```bash
git clone https://github.com/rocnubie/7-0-mcp.git
cd 7-0-mcp
pnpm install
```

Depois adicione na configuração do seu cliente MCP (`claude_desktop_config.json` para Claude Desktop, `mcp.json` para Cursor / Windsurf / Continue):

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

### Depurar com MCP Inspector

```bash
npx @modelcontextprotocol/inspector node src/index.mjs
```

## Links oficiais

- Website: https://seteazero.com
- Support: support@seteazero.com

## Desenvolvimento

```bash
pnpm install
pnpm start                 # executa o servidor via stdio
```

## Licença

MIT
