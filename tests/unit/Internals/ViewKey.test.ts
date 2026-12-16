/**
 * Tests for the plugin-owned view keys that replace the internal `leaf.id`
 * in render bookkeeping (see src/Internals/ViewKey.ts).
 */
import { getViewKey } from 'Internals/ViewKey';
import { describe, expect, it } from 'vitest';

describe('getViewKey', () => {
	it('returns a stable key for the same view object', () => {
		const view = {};
		expect(getViewKey(view)).toBe(getViewKey(view));
	});

	it('gives distinct keys to distinct view objects', () => {
		// two leaves showing the same file must not collapse to one key:
		// that collapse is the stale/duplicate-toolbar failure mode
		const first = {};
		const second = {};
		expect(getViewKey(first)).not.toBe(getViewKey(second));
	});

	it('assigns increasing keys', () => {
		const first = getViewKey({});
		const second = getViewKey({});
		expect(second).toBeGreaterThan(first);
	});
});
