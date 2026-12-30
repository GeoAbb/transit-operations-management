import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { downloadCsv } from './csv.js';

let blob, filename;

beforeEach(() => {
  // jsdom implements neither object URLs nor downloads.
  URL.createObjectURL = vi.fn(b => { blob = b; return 'blob:test'; });
  URL.revokeObjectURL = vi.fn();
  vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function () { filename = this.download; });
});
afterEach(() => vi.restoreAllMocks());

test('downloads the rows as a CSV file with the given name', async () => {
  downloadCsv('report.csv', [['Route', 'Trips'], ['12 Harbour', 120]]);
  expect(filename).toBe('report.csv');
  expect(blob.type).toContain('text/csv');
  expect(await blob.text()).toBe('"Route","Trips"\n"12 Harbour","120"');
  expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:test');
});

test('keeps commas, quotes and line breaks inside one cell', async () => {
  downloadCsv('x.csv', [['East, garage', 'the "40" group', 'a\nb']]);
  expect(await blob.text()).toBe('"East, garage","the ""40"" group","a\nb"');
});
