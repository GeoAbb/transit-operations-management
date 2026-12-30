import React from 'react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import ModuleView from './ModuleView.jsx';
import { downloadCsv } from './csv.js';
import { modules } from './data.js';

vi.mock('./csv.js', () => ({ downloadCsv: vi.fn() }));

const search = text => fireEvent.change(screen.getByPlaceholderText('Search'), { target: { value: text } });
const filter = status => fireEvent.change(screen.getByLabelText('Filter by status'), { target: { value: status } });
const ids = () => screen.queryAllByRole('row').slice(1).map(row => row.cells[0].textContent);

afterEach(() => { cleanup(); vi.clearAllMocks(); });

describe('Workforce', () => {
  beforeEach(() => { render(<ModuleView name="Workforce"/>); });

  test('search ignores case', () => {
    search('WEST');
    expect(ids()).toEqual(['D-201', 'D-202']);
  });

  test('status filter shows only that status', () => {
    filter('Open');
    expect(ids()).toEqual(['D-102', 'D-302']);
  });

  test('search and status filter combine', () => {
    filter('Open');
    search('north');
    expect(ids()).toEqual(['D-302']);
  });

  test('shows a message when nothing matches', () => {
    search('no such duty');
    expect(ids()).toEqual([]);
    expect(screen.getByText('No matching records.')).toBeTruthy();
  });

  test('exports only the visible rows, labelled as demonstration data', () => {
    filter('Open');
    search('north');
    fireEvent.click(screen.getByRole('button', { name: 'Export' }));
    expect(downloadCsv).toHaveBeenCalledExactlyOnceWith('tom-demo-workforce.csv', [
      ['DEMONSTRATION DATA'],
      ['Duty', 'Garage', 'Route group', 'Shift', 'Status'],
      ['D-302', 'North', '30–39', 'Night', 'Open']
    ]);
  });
});

test.each(Object.keys(modules))('%s shows all its records and is labelled as demonstration data', name => {
  render(<ModuleView name={name}/>);
  expect(ids()).toEqual(modules[name].rows.map(r => r[0]));
  expect(screen.getByText(/Demonstration data/)).toBeTruthy();
});
