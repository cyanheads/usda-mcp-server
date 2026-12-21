/**
 * @fileoverview Search spelling, rejection and page hints through the FDC HTTP boundary.
 * @module tests/services/fdc/search.test
 */

import { z } from '@cyanheads/mcp-ts-core';
import { JsonRpcErrorCode } from '@cyanheads/mcp-ts-core/errors';
import {
  createFetchMock,
  createMockContext,
  runToolContract,
} from '@cyanheads/mcp-ts-core/testing';
import { logger } from '@cyanheads/mcp-ts-core/utils';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { usdaSearchFoods } from '@/mcp-server/tools/definitions/usda-search-foods.tool.js';
import { getFdcService, initFdcService } from '@/services/fdc/fdc-service.js';
import { missingSearchWords, withoutAccents } from '@/services/fdc/search-terms.js';
import { allText, stall } from '../../helpers.js';

const food = { fdcId: 123, dataType: 'SR Legacy', description: 'Peppers, jalapeno, raw' };
const hit = { totalHits: 1, totalPages: 1, currentPage: 1, foods: [food] };
const miss = { totalHits: 0, totalPages: 0, currentPage: 1, foods: [] };
const withNotice = z.object({ notice: z.string() });
const rejected = () =>
  Response.json(
    { error: 'Bad Request', message: 'Invalid request. Please try again.' },
    { status: 400 },
  );
let http: ReturnType<typeof createFetchMock>;
let respond: (request: Request) => Response | Promise<Response>;

beforeEach(() => {
  vi.stubEnv('USDA_FDC_API_KEY', 'test-key');
  respond = () => Response.json(hit);
  http = createFetchMock([
    { method: 'POST', match: /\/foods\/search$/, respond: (request) => respond(request) },
  ]);
  http.install();
  initFdcService();
});

afterEach(() => {
  http.restore();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

it('keeps the first Branded match for the literal accent', async () => {
  respond = () =>
    Response.json({ ...hit, foods: [{ ...food, dataType: 'Branded', description: 'JALAPEÑO' }] });
  const result = await runToolContract(usdaSearchFoods, {
    query: 'jalapeño',
    dataType: ['Branded'],
  });
  expect(http.calls).toHaveLength(1);
  expect(await http.calls[0]?.request.json()).toMatchObject({ query: 'jalapeño' });
  expect(result.structuredContent).not.toHaveProperty('notice');
  expect(allText(result.content)).toContain('JALAPEÑO');
});

it.each(['"café noir"', 'café AND tea', 'café~', 'jalapeño*', 'jalapeño\\', 'tea', '044500975932'])(
  'leaves %j at one request on a miss',
  async (query) => {
    respond = () => Response.json(miss);
    const result = await runToolContract(usdaSearchFoods, { query });
    expect(result.structuredContent).toMatchObject({
      error: { data: { reason: 'no_results', query } },
    });
    expect(http.calls).toHaveLength(1);
  },
);

it('never retries an empty page with a positive total', async () => {
  respond = () => Response.json({ ...hit, foods: [] });
  const result = await runToolContract(usdaSearchFoods, { query: 'jalapeño', pageNumber: 2 });
  expect(result.structuredContent).toMatchObject({ foods: [], currentPage: 2, totalHits: 1 });
  expect(http.calls).toHaveLength(1);
});

it.each(['banana', 'café noir', '青い 豆', '044500975932', '11111000', 'rice and beans'])(
  'gives retry guidance for a plain 400 on %j',
  async (query) => {
    respond = rejected;
    const log = vi.spyOn(logger, 'error').mockImplementation(() => {});
    const result = await runToolContract(usdaSearchFoods, { query });
    const hint = 'Retry this search later with the same query.';
    expect(result.structuredContent).toMatchObject({
      error: {
        code: JsonRpcErrorCode.ServiceUnavailable,
        data: { reason: 'search_unavailable', query, retryable: true, recovery: { hint } },
      },
    });
    expect(allText(result.content)).toContain(hint);
    expect(JSON.stringify(result)).not.toMatch(/https?:|test-key|syntax| OR /);
    expect(http.calls).toHaveLength(1);
    expect(log).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ extra: expect.objectContaining({ statusCode: 400 }) }),
    );
  },
);

it.each(['beef AND', 'NOT milk', 'beef\\', 'café~', 'a OR b', 'a+b', 'a/b', 'a:b', '"apple"'])(
  'retains syntax recovery on %j',
  async (query) => {
    respond = rejected;
    const result = await runToolContract(usdaSearchFoods, { query });
    expect(result.structuredContent).toMatchObject({
      error: { data: { reason: 'query_syntax', query } },
    });
    expect(allText(result.content)).toContain('trailing backslash');
    expect(http.calls).toHaveLength(1);
  },
);

it.each(['jalapeño', 'jalapen\u0303o'])(
  'folds %j once and preserves filters and paging',
  async (query) => {
    respond = () =>
      Response.json(
        http.calls.length === 1 ? miss : { ...hit, totalHits: 3, currentPage: 2, totalPages: 3 },
      );
    const filters = {
      pageNumber: 2,
      pageSize: 1,
      dataType: ['Branded' as const],
      requireAllWords: true,
    };
    const result = await runToolContract(usdaSearchFoods, {
      query,
      ...filters,
      brandOwner: 'Café',
      foodCategory: 'Pâté',
    });
    const body = { ...filters, brandOwner: '"Café"', foodCategory: '"Pâté"' };
    expect(await Promise.all(http.calls.map((c) => c.request.json()))).toEqual([
      { ...body, query },
      { ...body, query: 'jalapeno' },
    ]);
    const notice = `No matches for "${query}". Searched "jalapeno" without accents.`;
    expect(result.structuredContent).toMatchObject({ notice, currentPage: 2, totalHits: 3 });
    expect(allText(result.content)).toContain(notice);
  },
);

it('reports both misses and keeps caller wording and recovery', async () => {
  respond = () => Response.json(miss);
  const result = await runToolContract(usdaSearchFoods, {
    query: 'jalapeño',
    requireAllWords: true,
  });
  expect(result.structuredContent).toMatchObject({
    error: {
      message: expect.stringMatching(/jalapeño.*jalapeno/),
      data: {
        reason: 'no_results',
        query: 'jalapeño',
        recovery: { hint: expect.stringMatching(/^Retry without requireAllWords/) },
      },
    },
  });
  expect(allText(result.content)).toMatch(/jalapeño.*jalapeno/);
  expect(http.calls).toHaveLength(2);
});

it('keeps the original query on a fallback 400', async () => {
  respond = () => (http.calls.length === 1 ? Response.json(miss) : rejected());
  const result = await runToolContract(usdaSearchFoods, { query: 'jalapeño' });
  expect(result.structuredContent).toMatchObject({
    error: { data: { reason: 'search_unavailable', query: 'jalapeño' } },
  });
  expect(allText(result.content)).toMatch(/jalapeño.*jalapeno/);
  expect(http.calls).toHaveLength(2);
});

it('never infers zero from an absent total', async () => {
  respond = () => Response.json({ foods: [] });
  const result = await runToolContract(usdaSearchFoods, { query: 'jalapeño' });
  expect(result.structuredContent).toMatchObject({
    error: { data: { reason: 'search_unavailable' } },
  });
  expect(http.calls).toHaveLength(1);
});

it('never reports no matches when FDC omits a page it counts', async () => {
  respond = () => Response.json({ totalHits: 3 });
  const result = await runToolContract(usdaSearchFoods, { query: 'jalapeño' });
  expect(result.structuredContent).toMatchObject({
    error: { data: { reason: 'search_unavailable' } },
  });
  expect(http.calls).toHaveLength(1);
});

it('does not fold into an operator or an empty string', () => {
  expect(withoutAccents('ÁND milk')).toBeUndefined();
  expect(withoutAccents('\u0300')).toBeUndefined();
});

it.each(['\u0315\u0300', '\u0315\u0300\r\n'])(
  'bounds CPU for mixed combining marks %j',
  { timeout: 0 },
  (unit) => {
    const build = (size: number) => `café raw${unit.repeat(size / unit.length)}\n`;
    function measure(query: string) {
      const start = process.threadCpuUsage();
      const folded = withoutAccents(query);
      const missing = missingSearchWords(query, [food]);
      const used = process.threadCpuUsage(start);
      expect(folded).toBe('cafe raw');
      expect(missing).toContain('café');
      return used.user + used.system;
    }
    const base = build(5000);
    measure(base);
    for (let size = 10000; size <= 320000; size *= 2) {
      const input = build(size);
      let least = Number.POSITIVE_INFINITY;
      let growth = Number.POSITIVE_INFINITY;
      for (let pair = 0; pair < 2; pair++) {
        const baseline = measure(base);
        const elapsed = measure(input);
        least = Math.min(least, elapsed);
        growth = Math.min(growth, elapsed / baseline);
      }
      expect(least, `${size} chars`).toBeLessThan(5000 + size);
      expect(growth, `${size} chars against 5000`).toBeLessThan(256);
    }
  },
);

it('cancels the second spelling in flight', async () => {
  const controller = new AbortController();
  respond = (request) => {
    if (http.calls.length === 1) return Response.json(miss);
    const pending = stall(request);
    controller.abort();
    return pending;
  };
  await expect(
    getFdcService().searchFoods(
      { query: 'jalapeño' },
      createMockContext({ signal: controller.signal }),
    ),
  ).rejects.toMatchObject({ code: JsonRpcErrorCode.RequestCancelled });
  expect(http.calls).toHaveLength(2);
});

it.each([500, 501, 9999])(
  'uses fallback totals for page %i with no probe word hints',
  async (pageNumber) => {
    respond = () =>
      Response.json(
        http.calls.length === 1 ? miss : { ...hit, totalHits: 120000, totalPages: 600 },
      );
    const result = await runToolContract(usdaSearchFoods, {
      query: 'café brocoli',
      pageNumber,
      pageSize: 200,
    });
    expect(http.calls).toHaveLength(2);
    expect(await http.calls[1]?.request.json()).toMatchObject({
      pageNumber: pageNumber === 500 ? 500 : 1,
      pageSize: 200,
    });
    expect(allText(result.content)).toContain('without accents');
    expect(allText(result.content)).not.toContain('Not found on');
    if (pageNumber === 501) {
      expect(result.structuredContent).toMatchObject({
        error: {
          message: expect.stringContaining('cafe brocoli'),
          data: { reason: 'result_window_exceeded', query: 'café brocoli', lastReachablePage: 500 },
        },
      });
    } else {
      expect(result.structuredContent).toMatchObject({
        totalHits: 120000,
        notice: expect.stringContaining('without accents'),
        foods: pageNumber === 500 ? [{ fdcId: 123 }] : [],
      });
    }
  },
);

it('charges both spellings against one 45s deadline', async () => {
  vi.useFakeTimers();
  respond = (request) =>
    http.calls.length === 1
      ? new Promise((resolve) => setTimeout(() => resolve(Response.json(miss)), 12000))
      : stall(request);
  const call = getFdcService()
    .searchFoods({ query: 'jalapeño' }, createMockContext())
    .catch((e: unknown) => e);
  await vi.advanceTimersByTimeAsync(45000);
  expect(await call).toMatchObject({ data: { reason: 'retry_deadline_exceeded' } });
  expect(http.calls.length).toBeGreaterThan(1);
});

it('composes word, fallback, size and window hints for the effective spelling', async () => {
  respond = () =>
    Response.json(
      http.calls.length === 1
        ? miss
        : {
            ...hit,
            totalHits: 120000,
            totalPages: 600,
            foods: [{ ...food, description: 'Cafe, raw' }],
          },
    );
  const result = await runToolContract(usdaSearchFoods, {
    query: 'café brocoli BROCOLI raw',
    pageSize: 201,
  });
  const { notice } = withNotice.parse(result.structuredContent);
  expect(notice).toMatch(/^Requested pageSize 201 /);
  expect(notice).toContain('without accents');
  expect(notice).toContain('200');
  expect(notice).toContain('100,000');
  expect(notice).toContain('Not found on this first page: brocoli.');
  expect(notice).toContain('brocoli~');
  expect(allText(result.content)).toContain(notice);
});

it.each([
  'description',
  'scientificName',
  'commonNames',
  'additionalDescriptions',
  'brandName',
  'brandOwner',
  'ingredients',
])('checks %s before normalization', async (key) => {
  respond = () =>
    Response.json({ ...hit, foods: [{ ...food, dataType: 'Branded', [key]: 'Red-TOMATO' }] });
  const result = await runToolContract(usdaSearchFoods, { query: 'tomatoes brocoli' });
  const { notice } = withNotice.parse(result.structuredContent);
  expect(notice).toContain('Not found on this first page: brocoli.');
  expect(allText(result.content)).toContain(notice);
  expect(http.calls).toHaveLength(1);
});

it.each(['raw [ brocoli', 'raw / brocoli', 'raw 1/8" brocoli'])(
  'checks plain words after punctuation sent literally in %j',
  async (query) => {
    const result = await runToolContract(usdaSearchFoods, { query });
    const { notice } = withNotice.parse(result.structuredContent);
    expect(notice).toContain('Not found on this first page: brocoli.');
    expect(allText(result.content)).toContain(notice);
    expect(http.calls).toHaveLength(1);
  },
);

it('ignores syntax inside a mixed query without suppressing plain terms', async () => {
  const query =
    'raw "black bean" +milk -cream !lime NOT peas OR beef* beans~ tofu^2 description:meat [a TO c] /chick.*/ brand:(one (two)) brocoli';
  const result = await runToolContract(usdaSearchFoods, { query });
  expect(result.structuredContent).toMatchObject({
    notice: expect.stringContaining('Not found on this first page: brocoli.'),
  });
});

it.each([
  ['cafe\u0301', 'Café'],
  ['Café', 'cafe\u0301'],
  ['pa\u0302te', 'pâte'],
])('matches %s against canonically equivalent %s', (query, description) => {
  expect(missingSearchWords(`${query} brocoli`, [{ ...food, description }])).toEqual(['brocoli']);
});

it('keeps more than 30 consecutive marks literal on just that token', () => {
  const query = 'Café pâte';
  const description = (count: number) => `cafe${'\u0301'.repeat(count)} pa\u0302te`;
  expect(missingSearchWords(query, [{ ...food, description: description(30) }])).toEqual([]);
  expect(missingSearchWords(query, [{ ...food, description: description(31) }])).toEqual(['Café']);
});

it('matches short words from the start of a token, including after punctuation', () => {
  expect(missingSearchWords('raw, PEPPERS ano', [food])).toEqual(['ano']);
});

it.each([{ pageNumber: 2 }, { requireAllWords: true }, { query: 'raw +brocoli' }])(
  'skips word hints on %o',
  async (args) => {
    respond = () =>
      Response.json({ ...hit, totalHits: 20, totalPages: 2, currentPage: args.pageNumber ?? 1 });
    const result = await runToolContract(usdaSearchFoods, { query: 'raw brocoli', ...args });
    expect(result.isError).toBeFalsy();
    expect(result.structuredContent).not.toHaveProperty('notice');
  },
);
