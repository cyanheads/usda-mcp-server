<div align="center">
  <h1>@cyanheads/usda-mcp-server</h1>
  <p><b>Search foods, compare nutrients, and look up the full USDA FoodData Central database via MCP. STDIO or Streamable HTTP.</b>
  <div>5 Tools • 3 Resources</div>
  </p>
</div>

<div align="center">

[![Version](https://img.shields.io/badge/Version-0.3.0-blue.svg?style=flat-square)](./CHANGELOG.md) [![License](https://img.shields.io/badge/License-Apache%202.0-orange.svg?style=flat-square)](./LICENSE) [![Docker](https://img.shields.io/badge/Docker-ghcr.io-2496ED?style=flat-square&logo=docker&logoColor=white)](https://github.com/users/cyanheads/packages/container/package/usda-mcp-server) [![MCP SDK](https://img.shields.io/badge/MCP%20SDK-^2.5.0-green.svg?style=flat-square)](https://modelcontextprotocol.io/) [![npm](https://img.shields.io/npm/v/@cyanheads/usda-mcp-server?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/package/@cyanheads/usda-mcp-server) [![TypeScript](https://img.shields.io/badge/TypeScript-^7.1.2-3178C6.svg?style=flat-square)](https://www.typescriptlang.org/) [![Bun](https://img.shields.io/badge/Bun-v1.4.4-blueviolet.svg?style=flat-square)](https://bun.sh/)

</div>

<div align="center">

[![Install in Claude Desktop](https://img.shields.io/badge/Install_in-Claude_Desktop-D97757?style=for-the-badge&logo=anthropic&logoColor=white)](https://github.com/cyanheads/usda-mcp-server/releases/latest/download/usda-mcp-server.mcpb) [![Install in Codex](https://img.shields.io/badge/Install_in-Codex-000000?style=for-the-badge&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyByb2xlPSJpbWciIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48dGl0bGU%2BT3BlbkFJPC90aXRsZT48cGF0aCBmaWxsPSJ3aGl0ZSIgZD0iTTIyLjI4MTkgOS44MjExYTUuOTg0NyA1Ljk4NDcgMCAwIDAtLjUxNTctNC45MTA4IDYuMDQ2MiA2LjA0NjIgMCAwIDAtNi41MDk4LTIuOUE2LjA2NTEgNi4wNjUxIDAgMCAwIDQuOTgwNyA0LjE4MThhNS45ODQ3IDUuOTg0NyAwIDAgMC0zLjk5NzcgMi45IDYuMDQ2MiA2LjA0NjIgMCAwIDAgLjc0MjcgNy4wOTY2IDUuOTggNS45OCAwIDAgMCAuNTExIDQuOTEwNyA2LjA1MSA2LjA1MSAwIDAgMCA2LjUxNDYgMi45MDAxQTUuOTg0NyA1Ljk4NDcgMCAwIDAgMTMuMjU5OSAyNGE2LjA1NTcgNi4wNTU3IDAgMCAwIDUuNzcxOC00LjIwNTggNS45ODk0IDUuOTg5NCAwIDAgMCAzLjk5NzctMi45MDAxIDYuMDU1NyA2LjA1NTcgMCAwIDAtLjc0NzUtNy4wNzI5em0tOS4wMjIgMTIuNjA4MWE0LjQ3NTUgNC40NzU1IDAgMCAxLTIuODc2NC0xLjA0MDhsLjE0MTktLjA4MDQgNC43NzgzLTIuNzU4MmEuNzk0OC43OTQ4IDAgMCAwIC4zOTI3LS42ODEzdi02LjczNjlsMi4wMiAxLjE2ODZhLjA3MS4wNzEgMCAwIDEgLjAzOC4wNTJ2NS41ODI2YTQuNTA0IDQuNTA0IDAgMCAxLTQuNDk0NSA0LjQ5NDR6bS05LjY2MDctNC4xMjU0YTQuNDcwOCA0LjQ3MDggMCAwIDEtLjUzNDYtMy4wMTM3bC4xNDIuMDg1MiA0Ljc4MyAyLjc1ODJhLjc3MTIuNzcxMiAwIDAgMCAuNzgwNiAwbDUuODQyOC0zLjM2ODV2Mi4zMzI0YS4wODA0LjA4MDQgMCAwIDEtLjAzMzIuMDYxNUw5Ljc0IDE5Ljk1MDJhNC40OTkyIDQuNDk5MiAwIDAgMS02LjE0MDgtMS42NDY0ek0yLjM0MDggNy44OTU2YTQuNDg1IDQuNDg1IDAgMCAxIDIuMzY1NS0xLjk3MjhWMTEuNmEuNzY2NC43NjY0IDAgMCAwIC4zODc5LjY3NjVsNS44MTQ0IDMuMzU0My0yLjAyMDEgMS4xNjg1YS4wNzU3LjA3NTcgMCAwIDEtLjA3MSAwbC00LjgzMDMtMi43ODY1QTQuNTA0IDQuNTA0IDAgMCAxIDIuMzQwOCA3Ljg3MnptMTYuNTk2MyAzLjg1NThMMTMuMTAzOCA4LjM2NCAxNS4xMTkyIDcuMmEuMDc1Ny4wNzU3IDAgMCAxIC4wNzEgMGw0LjgzMDMgMi43OTEzYTQuNDk0NCA0LjQ5NDQgMCAwIDEtLjY3NjUgOC4xMDQydi01LjY3NzJhLjc5Ljc5IDAgMCAwLS40MDctLjY2N3ptMi4wMTA3LTMuMDIzMWwtLjE0Mi0uMDg1Mi00Ljc3MzUtMi43ODE4YS43NzU5Ljc3NTkgMCAwIDAtLjc4NTQgMEw5LjQwOSA5LjIyOTdWNi44OTc0YS4wNjYyLjA2NjIgMCAwIDEgLjAyODQtLjA2MTVsNC44MzAzLTIuNzg2NmE0LjQ5OTIgNC40OTkyIDAgMCAxIDYuNjgwMiA0LjY2ek04LjMwNjUgMTIuODYzbC0yLjAyLTEuMTYzOGEuMDgwNC4wODA0IDAgMCAxLS4wMzgtLjA1NjdWNi4wNzQyYTQuNDk5MiA0LjQ5OTIgMCAwIDEgNy4zNzU3LTMuNDUzN2wtLjE0Mi4wODA1TDguNzA0IDUuNDU5YS43OTQ4Ljc5NDggMCAwIDAtLjM5MjcuNjgxM3ptMS4wOTc2LTIuMzY1NGwyLjYwMi0xLjQ5OTggMi42MDY5IDEuNDk5OHYyLjk5OTRsLTIuNTk3NCAxLjQ5OTctMi42MDY3LTEuNDk5N1oiLz48L3N2Zz4%3D)](https://developers.openai.com/codex/mcp) [![Install in GitHub Copilot](https://img.shields.io/badge/Install_in-GitHub_Copilot-000000?style=for-the-badge&logo=githubcopilot&logoColor=white)](https://vscode.dev/redirect?url=vscode:mcp/install?%7B%22name%22%3A%22usda-mcp-server%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22%40cyanheads%2Fusda-mcp-server%22%5D%2C%22env%22%3A%7B%22USDA_FDC_API_KEY%22%3A%22your-api-key%22%7D%7D)

[![Framework](https://img.shields.io/badge/Built%20on-@cyanheads/mcp--ts--core-67E8F9?style=flat-square)](https://www.npmjs.com/package/@cyanheads/mcp-ts-core)

</div>

<div align="center">

**Public Hosted Server:** [https://usda.caseyjhand.com/mcp](https://usda.caseyjhand.com/mcp)

</div>

---

## Overview

Nutrition data for roughly 400,000 foods from USDA FoodData Central, the US government's authoritative food composition database. Search by keyword or UPC, pull full nutrient profiles scaled to any portion, and compare foods side by side.

### Tools

| Tool | Description |
|:---|:---|
| `usda_search_foods` | Search foods by keyword, ingredient, or UPC/GTIN across SR Legacy, Foundation, Survey (FNDDS), and Branded data sources |
| `usda_get_food` | Full nutrient profile for one food by FDC ID, with optional per-portion scaling |
| `usda_get_foods` | Batch nutrient fetch for 2–500 FDC IDs, 20 distinct IDs per call |
| `usda_compare_foods` | Side-by-side nutrient comparison of up to 5 foods from 2–500 FDC IDs, formatted as a markdown table |
| `usda_list_nutrients` | Static FDC nutrient reference table (269 nutrients) with IDs, names, units, and categories |

### Resources

| Resource | Description |
|:---|:---|
| `usda://food/{fdcId}` | Full nutrient profile for a specific food by FDC ID |
| `usda://nutrients` | Complete FDC nutrient reference list |
| `skill://usda-guide/SKILL.md` | Food selection, serving-weight, and missing-nutrient guidance for agents |

Food profiles and the nutrient reference are also reachable via tools. Use `usda_search_foods` to discover FDC IDs before reading food resources.

## Capability reference

### `usda_search_foods` <sub>tool</sub>

- Query by keyword, ingredient name, or UPC/GTIN code; optional `dataType[]` filter across SR Legacy, Foundation, Survey (FNDDS), and Branded. Without `dataType` the search covers `["SR Legacy"]`, `["Branded"]` once `brandOwner` is set, or `["Branded", "Survey (FNDDS)"]` when the query is 8–14 digits alone (a UPC/GTIN barcode or an FNDDS food code); a barcode matches the Branded `gtinUpc`. A 12-, 13-, or 14-digit code with a valid GTIN check digit also matches the other forms FDC stores that GTIN in (leading zeros added or dropped down to 12 digits, and the 12-digit form without its check digit) in the same call, and each row keeps its stored `gtinUpc`; any other code matches only as FDC stores it. A barcode query that finds nothing hints at a product-name search with `dataType: ["Branded"]`
- By default, a food matching any one query word counts. With at least two distinct plain words, the server checks the first page for missing words such as `brocoli` in `brocoli raw`. It compares up to the first four characters of each word and flags missing prefixes without changing the results. `requireAllWords: true` requires every word and skips this check. `"quoted phrases"`, `OR`, and other Lucene operators keep their meaning.
- If a plain accented name gets zero hits, the server tries it once without accents under the same 45-second deadline. For example, `jalapeño` can find `jalapeno` in SR Legacy. The notice shows both spellings. An exact accented match takes priority.
- `brandOwner` and `foodCategory` filters match as one phrase, ignoring case and punctuation; a value containing `*` or `?` is sent as wildcard terms, each word matched on its own (`Poult*`); a whole word followed by `*` can match nothing (`Poultry*` does), so shorten it. `pageSize` (default 10) and `pageNumber` paginate; a `pageSize` above FDC's maximum of 200 is served at 200 with a notice, and pages then count at 200. `USDA_CLAMP_LIMITS=false` rejects it instead
- Returns FDC IDs plus available preview nutrients: protein (1003), fat (1004), carbohydrate (1005), fiber (1079, and 2033 for AOAC 2011.25 total dietary fiber, a separate measure some Foundation foods report beside or instead of 1079), and energy (1008, 1062, 2047, 2048). Original values, units, order, and distinct fiber and energy measures are preserved; missing entries are omitted. Use `usda_get_food` for other nutrients or the full profile
- Each food carries `basisUnit` — what the nutrient amounts are per 100 of: `g`, `ml` for a Branded label in ml or MLT, or absent when the label unit (IU, MG, or none) fixes neither, in which case the amounts are per 100 label units and the basis is unverified. Branded foods also return `gtinUpc`
- FDC serves only the first 100,000 results of a search. A page past that window fails with `result_window_exceeded` (naming the last reachable page); a page past the last page returns empty `foods[]`, the requested page, totals, and a notice with a valid `pageNumber` when the query has matches
- Typed errors: `query_empty` (blank query), `query_syntax` (check Lucene syntax after a 400), `search_unavailable` (retry later if FDC rejects plain words or a barcode with a 400, returns an invalid or missing hit count, or omits the foods on a matching page), `no_results` (nothing matched in the requested data sources), `result_window_exceeded` (`pageSize` × `pageNumber`, at the `pageSize` served, beyond the first 100,000 results), `retry_deadline_exceeded` (FDC did not answer within the call's 45 s budget; retry once)

---

### `usda_get_food` <sub>tool</sub>

- Full nutrient profile for one `fdcId`; optional `nutrients[]` filter to specific IDs, with requested IDs the food does not report listed in `missingNutrients`
- Values are per 100 of `basisUnit`: `g` for every non-Branded food and for Branded labels in `g` / `GRM` / `GM`, `ml` for Branded labels in ml or MLT, absent when the label unit fixes neither (basis unverified, per 100 label units). Branded foods also return `gtinUpc`, `servingSize`, `servingSizeUnit`, and `householdServingFullText`
- Optional `unit` (`g` / `oz` / `lb` / `kg` / `serving`) with an optional `quantity` scales every value from that per-100 basis; `quantity` defaults to 100 for mass units and 1 for `serving`. Serving uses the valid portion FDC displays first (lowest `sequenceNumber`), or a positive finite Branded label size in `g` / `GRM` / `GM` (case-insensitive) when no portion exists, multiplied by `quantity`. On an `ml` or label-unit basis a mass unit is applied to that basis unconverted, and a notice says so
- Optional `provenance: true` (default `false`) adds what FDC sends about how each nutrient value was obtained: `derivation` (`code`, `description`, optional `source`), `dataPoints` (samples behind the value), and `min`, `max`, `median`. A key FDC does not send is absent, never `0` or `null`, and no derivation is inferred; `min`, `max`, and `median` are in the unit and basis of `amount` and scale with it under `quantity` and `unit`, while `dataPoints` never scales. SR Legacy sends `dataPoints` on every row, a derivation on some rows, and `min`/`max` on some foods; Foundation sends a derivation on every valued row, `dataPoints` on analytical rows, and `min`/`max`/`median` on most rows; Branded sends only a derivation (source `Manufacturer's analytical; partial documentation`); Survey (FNDDS) sends none. Derivation code `Z` is an assumed zero, not a measurement. Each nutrient line in the text output gains a suffix with the same data. The response is two to three times as large
- `servingInfo` identifies the resolved portion or label serving and its gram weight; `allPortions[]` contains actual portion definitions only, in FDC's display order (ascending `sequenceNumber`, ties as FDC lists them, unnumbered portions last), so `servingInfo` is the first entry whenever a food has portions. Each portion carries `amount` (how many of the described unit the gram weight covers) when FDC sends one
- Typed errors: `not_found` (bad FDC ID), `quantity_without_unit`, `no_portion_data` (no valid portion or supported Branded gram label), `retry_deadline_exceeded` (FDC did not answer within the call's 45 s budget; retry once). Volume, IU, milligram labels, missing units, and invalid sizes require an explicit mass-unit request; no density is inferred

---

### `usda_get_foods` <sub>tool</sub>

- Batch fetch in one call; accepts 2–500 `fdcIds` entries, drops repeats, fetches the first 20 distinct IDs, and returns the rest in `deferredIds` with a notice naming the follow-up call (a single deferred ID goes to `usda_get_food`) and the `nutrients` and `provenance` to carry into it. `foods[]` and `failed[]` cover only the fetched IDs. `USDA_CLAMP_LIMITS=false` rejects more than 20 entries instead
- A multi-ID batch starts with one `/foods` request. If FDC sends no response headers within 8 s, or leaves the body unfinished 15 s after them (slow Foundation records, most often), each ID is refetched on its own inside the call's 45 s budget, at most 10 in flight across the server. IDs FDC does not return in time, or keeps failing on, join `deferredIds` ahead of those past the first 20, and the notice names them; `usda_get_food` can fetch one at a time
- Values are per 100 of each food's `basisUnit` (no portion scaling); each entry also carries `servingSizeUnit` for Branded foods
- `nutrients[]` filter strongly recommended — full profiles for 20 foods are large. Requested IDs a food does not report are listed in its `missingNutrients`
- Optional `provenance: true` (default `false`) adds the same per-nutrient `derivation`, `dataPoints`, `min`, `max`, and `median` as `usda_get_food`, each present only where FDC sends it and in the unit and basis of `amount`. Code `Z` is an assumed zero, and Survey (FNDDS) foods carry none of these fields. The response is two to three times as large
- Per-ID partial failure — IDs that return no data land in `failed[]` instead of aborting the batch; when every ID is unknown, `foods[]` is empty and `failed[]` holds them all
- Typed error: `retry_deadline_exceeded` when FDC answered none of the fetched IDs within the call's 45 s budget (retry once, or request fewer foods)

---

### `usda_compare_foods` <sub>tool</sub>

- Side-by-side comparison, pivoted one row per nutrient and one column per food; accepts 2–500 `fdcIds` entries, drops repeats (and repeats in `nutrients[]`), compares the first 5 distinct IDs, and returns the rest in `deferredIds` without requesting them from FDC, with a notice naming the follow-up call (`usda_compare_foods` with the IDs in `deferredIds` and the same `nutrients`, `quantity`, and `unit`; a single leftover ID is paired with one already compared). `USDA_CLAMP_LIMITS=false` rejects more than 5 entries instead
- Defaults to 12 commonly compared nutrients (energy, protein, fat, saturated fat, carbs, fiber, total sugars, sodium, potassium, calcium, iron, vitamin C) unless `nutrients[]` is given. Under the defaults, a food missing energy (1008) is filled from 2048, then 2047, and one missing total sugars (2000) from 1063; each fill is listed in `substitutions[]` (`fdcId`, `requested`, `used`) rather than `missingData[]`. An explicit `nutrients[]` is compared as given, without fills
- All values scaled to a common `quantity` + `unit` basis (default 100 g; `quantity` is an amount in `unit`, so `unit: "oz"` alone compares per 100 oz). A food whose `basisUnit` is `ml`, or absent, is compared on that basis without conversion and a notice names it
- Proceeds with the valid foods when some IDs return no data; throws `too_few_foods` when `fdcIds` holds fewer than 2 distinct IDs (before any FDC request) or fewer than 2 of the compared IDs resolve. IDs past the first 5 never count toward the two-food minimum
- IDs among the first 5 that FDC does not return before the call's 45 s deadline, or keeps failing on, are left out and listed in `deferredIds` ahead of those past the first 5, with a notice; when that leaves fewer than 2 foods, the call fails with `retry_deadline_exceeded` (retry once, or fetch the IDs with `usda_get_food`), or with `too_few_foods` when even answers for the deferred IDs could not make 2 foods
- Rows where every food is null for that nutrient are filtered out

---

### `usda_list_nutrients` <sub>tool</sub>

- Static reference table of 269 tracked FDC nutrients — no API call
- Optional `category` filter: `macronutrients`, `vitamins`, `minerals`, `lipids`, `amino_acids`, `other`
- Optional `query`: part of a nutrient name, matched case-insensitively (`lutein`, `18:1`), or a whole FDC nutrient ID (`1062`) or SR number (`268`); it combines with `category`, and a blank query is ignored. No match returns `nutrients: []` with a `notice` saying what to try and the query echoed as `effectiveQuery`
- Returns each nutrient's ID, name, SR reference number, unit, and category — resolve a name to the ID used by `nutrients[]` elsewhere

---

### `usda://food/{fdcId}` <sub>resource</sub>

- Same data as `usda_get_food` without portion scaling, with `portions` in the same display order — full nutrient profile per 100 of `basisUnit` (per 100 g, or per 100 ml for a Branded food labeled in ml; absent `basisUnit` means a label unit that fixes neither) as `application/json`
- `fdcId` must be a bare positive integer (no sign, leading zero, decimal, or exponent); anything else throws `invalid_id`
- `not_found` when the ID doesn't exist in FDC; `retry_deadline_exceeded` when FDC does not answer within the call's 45 s budget

---

### `usda://nutrients` <sub>resource</sub>

- Complete FDC nutrient reference — same content as `usda_list_nutrients` with no filter
- Served as `application/json` with a 1-hour public cache hint, since the table is bundled at build time and identical for every caller

### `skill://usda-guide/SKILL.md` <sub>resource</sub>

Guidance for matching food records, choosing a serving weight, and reporting incomplete nutrient coverage. The same [usda-guide](./skills/usda-guide/SKILL.md) ships with plugin installs, npm, Docker, and the desktop bundle.

## Features

Built on [`@cyanheads/mcp-ts-core`](https://github.com/cyanheads/mcp-ts-core): stdio and Streamable HTTP transports, pluggable auth (`none` / `jwt` / `oauth`), swappable storage (`in-memory`, `filesystem`, `Supabase`, `Cloudflare KV/R2/D1`), structured logging with optional OpenTelemetry tracing.

FoodData Central-specific:

- Type-safe client for the USDA FoodData Central REST API (`api.nal.usda.gov/fdc/v1`)
- Normalization layer that handles inconsistent API response shapes across search, single-food, and batch endpoints
- Batch API endpoint (`/foods`) with per-food partial failure reporting; a batch that times out is refetched one ID per request, and IDs FDC does not return in time are deferred rather than failing the call
- HTML response detection (rate-limit proxy returns 200 HTML) with service-unavailable error surfacing
- Static nutrient reference dictionary — 269 nutrients with FDC IDs, SR numbers, units, and categories; no API call required

Agent-friendly output:

- Provenance preserved — FDC data source (`dataType`) on every food result so callers know whether they're reading curated research data or label-derived branded values, and, with `provenance: true` on `usda_get_food` and `usda_get_foods`, each nutrient's derivation, sample count, and spread as FDC sends them
- Partial failure reporting — batch tools (`usda_get_foods`, `usda_compare_foods`) return successes alongside structured `failed[]` / `missingData[]` / `deferredIds[]` entries rather than failing the whole request
- Cross-reference hints — FDC IDs and tool names in descriptions so agents know exactly which call to make next (search → get → compare workflow)

## Getting started

Connect to the hosted instance, no install:

```sh
claude mcp add --transport http usda-mcp-server https://usda.caseyjhand.com/mcp
```

Or run it locally:

```sh
claude mcp add usda-mcp-server -e USDA_FDC_API_KEY=your-key -- npx -y @cyanheads/usda-mcp-server
```

For other clients, add this to the MCP config file:

```json
{
  "mcpServers": {
    "usda-mcp-server": {
      "command": "npx",
      "args": ["-y", "@cyanheads/usda-mcp-server"],
      "env": { "USDA_FDC_API_KEY": "your-api-key" }
    }
  }
}
```

Get a free key at [api.data.gov/signup](https://api.data.gov/signup/). Food search, lookup, and comparison require it; the static nutrient reference works without it. For Docker or a source build, see [Running the server](#running-the-server).

## Configuration

| Variable | Description | Default |
|:---------|:------------|:--------|
| `USDA_FDC_API_KEY` | **Required for FoodData Central-backed tools** (search, get, batch, compare) — not for startup or `usda_list_nutrients`. Get a free key at [api.data.gov](https://api.data.gov/signup/). | — |
| `USDA_CLAMP_LIMITS` | `true`: an over-limit request is served up to its cap with a notice. `usda_get_foods` fetches the first 20 distinct IDs and `usda_compare_foods` compares the first 5, returning the rest as `deferredIds`; `usda_search_foods` serves a `pageSize` above 200 at 200. `false`: more than 20 `usda_get_foods` entries, more than 5 `usda_compare_foods` entries, or a `pageSize` above 200 is rejected. An empty value reads as unset (`true`); a value that is not a boolean string fails startup. | `true` |
| `MCP_TRANSPORT_TYPE` | Transport: `stdio` or `http`. | `stdio` |
| `MCP_HTTP_PORT` | Port for HTTP server. | `3010` |
| `MCP_AUTH_MODE` | Auth mode: `none`, `jwt`, or `oauth`. | `none` |
| `MCP_LOG_LEVEL` | Log level (RFC 5424). | `info` |
| `LOGS_DIR` | Directory for log files (Node.js only). | `<project-root>/logs` |
| `STORAGE_PROVIDER_TYPE` | Storage backend. | `in-memory` |
| `OTEL_ENABLED` | Enable [OpenTelemetry instrumentation](https://github.com/cyanheads/mcp-ts-core/tree/main/docs/telemetry) (spans, metrics, completion logs). | `false` |
| `MCP_USAGE_REPORTING` | Opt in to [usage reports](#usage-reports) with `true`. Respects `DO_NOT_TRACK`. | off |

See [`.env.example`](./.env.example) for the full list of optional overrides.

### Usage reports

Usage reports are **off by default**. Set `MCP_USAGE_REPORTING=true` to opt in. Setting `DO_NOT_TRACK` to a value other than `0`, `false`, `no`, or `off` keeps reports off.

When enabled, the server sends tool-call counts, failure types, latency, server and runtime versions, OS, and CPU architecture to `https://telemetry.cyanheads.com/v1/reports` daily and at shutdown. A keyed hash of a random ID identifies the install. Reports exclude argument values, results, error messages, environment values, and hostnames. To use your own receiver, set `MCP_USAGE_REPORTING_ENDPOINT`. See the [report format](https://github.com/cyanheads/mcp-ts-core/blob/main/framework-skills/api-telemetry/SKILL.md#usage-reports).

## Running the server

Requires [Bun v1.4.4](https://bun.sh/) or higher (or Node.js v24+).

### Local development

```sh
git clone https://github.com/cyanheads/usda-mcp-server.git
cd usda-mcp-server && bun install
cp .env.example .env   # set USDA_FDC_API_KEY
```

- **Build and run:**

  ```sh
  # One-time build
  bun run rebuild

  # Run the built server
  bun run start:stdio
  # or
  bun run start:http
  ```

- **Run checks and tests:**

  ```sh
  bun run devcheck   # Lint, format, typecheck, security
  bun run test       # Vitest test suite
  bun run lint:mcp   # Validate MCP definitions against spec
  ```

### Docker

```sh
docker run --rm -e USDA_FDC_API_KEY=your-key -p 3010:3010 ghcr.io/cyanheads/usda-mcp-server:latest
```

The image defaults to HTTP transport, stateless session mode, and logs to `/var/log/usda-mcp-server`. For stdio, use `docker run -i --rm -e MCP_TRANSPORT_TYPE=stdio -e USDA_FDC_API_KEY=your-key ghcr.io/cyanheads/usda-mcp-server:latest`. To build locally, run `docker build -t usda-mcp-server .`; OpenTelemetry peer dependencies are installed by default — build with `--build-arg OTEL_ENABLED=false` to omit them.

## Project structure

| Directory | Purpose |
|:----------|:--------|
| `src/index.ts` | `createApp()` entry point — registers tools, resources, and inits `FdcService`. |
| `src/config` | Server-specific environment variable parsing and validation with Zod (`USDA_FDC_API_KEY`, `USDA_CLAMP_LIMITS`). |
| `src/mcp-server/tools` | Tool definitions (`*.tool.ts`) — search, get, batch, compare, list-nutrients. |
| `src/mcp-server/resources` | Resource definitions (`*.resource.ts`) — food profile and nutrient reference. |
| `src/services/fdc` | `FdcService` — USDA FDC API client, normalization, and static nutrient reference data. |
| `skills/` | Published guidance for agents calling the server. |
| `tests/` | Unit tests mirroring `src/` — every tool, resource, and the FDC service. |

## Development guide

See [`CLAUDE.md`](./CLAUDE.md) for development guidelines and architectural rules. The short version:

- Handlers throw, framework catches — no `try/catch` in tool logic
- Use `ctx.log` for request-scoped logging, `ctx.state` for tenant-scoped storage
- Register new tools and resources via the barrels in `src/mcp-server/*/definitions/index.ts`
- Wrap external API calls: validate raw → normalize to domain type → return output schema; never fabricate missing fields

## Contributing

Issues are welcome. Run checks and tests before submitting:

```sh
bun run devcheck
bun run test
```

## License

Apache-2.0 — see [LICENSE](LICENSE) for details.
