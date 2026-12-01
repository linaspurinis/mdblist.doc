import type { Cell } from '../data/supporter';

/** Text for a cell; booleans become ✓ / — unless `plain` asks for numbers only. */
export function formatCell(value: Cell, plain = false): string {
	if (value === true) return plain ? 'Yes' : '✓';
	if (value === false) return plain ? '0' : '—';
	if (typeof value === 'number') return value.toLocaleString('en-US');
	return value;
}
