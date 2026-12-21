# Changelog

All notable changes to this project. Each entry links to its full per-version file in [changelog/](changelog/).

## [0.3.0](changelog/0.3.x/0.3.0.md) — 2026-12-21 · ⚠️ Breaking

Usage reports are opt-in. Food searches retry accented names without accents after zero hits and flag missing words on the first page. Slow batches split into individual requests sooner.

## [0.2.3](changelog/0.2.x/0.2.3.md) — 2026-11-19

usda_get_food and usda_get_foods can report how FDC derived each nutrient value, usda_search_foods pages up to 200 foods, usda_list_nutrients takes a query over a table that now holds 269 nutrients, and usda_compare_foods drops repeated IDs and defers past 5.

## [0.2.2](changelog/0.2.x/0.2.2.md) — 2026-11-14

Portions follow FDC's display order, printed UPC/EAN barcodes also match the forms FDC stores with other leading zeros or no check digit, and a slow Foundation batch is refetched per ID, with IDs unanswered at the 45 s deadline deferred in usda_get_foods and usda_compare_foods.

## [0.2.1](changelog/0.2.x/0.2.1.md) — 2026-11-10

Per-100 basis labels for ml and label-unit Branded foods, phrase-matched brandOwner and foodCategory filters, requireAllWords, gtinUpc, missingNutrients, and usda_get_foods taking up to 500 IDs, fetching the first 20 distinct and returning the rest in deferredIds.

## [0.2.0](changelog/0.2.x/0.2.0.md) — 2026-10-25

Compact food previews, Branded label servings, and agent guidance for food selection and nutrient coverage.

## [0.1.13](changelog/0.1.x/0.1.13.md) — 2026-10-25

usda_search_foods escapes what FDC rejects (a slash, bracket, or brace outside a regex or range term, all quotes when their count is odd, unpaired parentheses) and reports remaining syntax errors as query_syntax; FDC calls share a 45 s retry deadline; usda_get_food applies a default quantity when only unit is sent; mcp-ts-core ^0.13.16.

## [0.1.12](changelog/0.1.x/0.1.12.md) — 2026-10-09

Adopts mcp-ts-core 0.13.7–0.13.14: error envelopes carry a request ID, numeric strings sent for number arguments are repaired, network-failure messages name FoodData Central by origin only, and the server.json HTTP entry now starts the HTTP transport; Docker images install dependencies on the build platform.

## [0.1.11](changelog/0.1.x/0.1.11.md) — 2026-09-21

Adopts mcp-ts-core 0.13.3-0.13.6: argument-rejection recovery hints, tool-error reason/retryable text, case-style key aliasing, and notice-severity lookup misses; adds a CodeQL workflow and corrects the HTTP host default stated in .env.example's comment.

## [0.1.10](changelog/0.1.x/0.1.10.md) — 2026-09-16

Adopts mcp-ts-core 0.13.2: stateless session posture in src/index.ts, argument rejections carry the InvalidParams envelope, and the server card publishes its resolved session mode. Fixes plugin manifests overwriting a user's API key with a placeholder; moves the skill tree to framework-skills/; raises the Bun floor to 1.4.0.

## [0.1.9](changelog/0.1.x/0.1.9.md) — 2026-08-25

Adopts mcp-ts-core's MCP SDK v2 migration (^0.12.3) — tool inputs are now strict (an unrecognized argument key is rejected by name, not dropped) and the outputSchema declares the error envelope; adds response cache hints; pins Bun to 1.4.0

## [0.1.8](changelog/0.1.x/0.1.8.md) — 2026-08-13

Log expected FDC 404s from usda_get_food's lookup at debug instead of error, so a missing FDC ID no longer inflates error-rate logs

## [0.1.7](changelog/0.1.x/0.1.7.md) — 2026-08-13

Fix wholesale nutrient-reference id/number drift, restore nutrients[] filtering across all three lookup tools, and correct usda_compare_foods' default Sugars row; adopt mcp-ts-core ^0.11.5

## [0.1.6](changelog/0.1.x/0.1.6.md) — 2026-06-20

Adopt mcp-ts-core ^0.10.9 — re-synced framework scripts, skills, and devcheck guards (new dependency-specifier check); no behavior changes

## [0.1.5](changelog/0.1.x/0.1.5.md) — 2026-06-12

Adopt mcp-ts-core ^0.10.6 — ValidationError error codes, search-result enrichment, explicit server identity; Docker healthcheck; dependency refresh

## [0.1.4](changelog/0.1.x/0.1.4.md) — 2026-05-24

Drop tsx, align all scripts to bun-native execution; add funding block

## [0.1.3](changelog/0.1.x/0.1.3.md) — 2026-05-24 · 🛡️ Security

Security fix (API key moved to header), 6 field-test bugs fixed, input validation hardened, tool descriptions improved, code simplified

## [0.1.2](changelog/0.1.x/0.1.2.md) — 2026-05-24

Scope npm package to @cyanheads/usda-mcp-server

## [0.1.1](changelog/0.1.x/0.1.1.md) — 2026-05-24

Launch release — full FDC implementation: 5 tools, 2 resources, 50 tests

## [0.1.0](changelog/0.1.x/0.1.0.md) — 2026-05-24

Initial release — USDA FoodData Central MCP server with 5 tools and 2 resources
