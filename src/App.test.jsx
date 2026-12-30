import React from 'react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from './App.jsx';
import { downloadCsv } from './csv.js';
import { modules } from './data.js';

vi.mock('./csv.js', () => ({ downloadCsv: vi.fn() }));

beforeEach(() => {
  // Recharts measures its container; jsdom has no ResizeObserver.
  vi.stubGlobal('ResizeObserver', class { observe() {} unobserve() {} disconnect() {} });
  render(<App/>);
});
afterEach(() => { cleanup(); vi.clearAllMocks(); vi.unstubAllGlobals(); });

test('navigation opens every module', () => {
  for (const name of Object.keys(modules)) {
    fireEvent.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(name);
    expect(screen.getAllByRole('row')).toHaveLength(modules[name].rows.length + 1);
  }
});

test('alert filter controls what is shown and exported', () => {
  fireEvent.change(screen.getByPlaceholderText('Filter alerts'), { target: { value: 'VEHICLE' } });
  expect(screen.getByText('1 OPEN')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Export alerts' }));
  const [, rows] = downloadCsv.mock.calls[0];
  expect(rows[0]).toEqual(['DEMONSTRATION DATA']);
  expect(rows.slice(2).map(r => r[0])).toEqual(['Vehicle availability constraint']);
});

test('dismissing an alert removes it', () => {
  fireEvent.click(screen.getAllByRole('button', { name: 'Dismiss' })[0]);
  expect(screen.queryByText('Operator coverage below target')).toBeNull();
  expect(screen.getByText('2 OPEN')).toBeTruthy();
});
