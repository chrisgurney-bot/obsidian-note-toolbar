/**
 * Gallery version gate: version comparison, and the shipped Gallery
 * data staying valid (well-formed versions above the plugin floor).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { compareVersions, isValidVersion, meetsMinAppVersion } from 'Gallery/GalleryVersion';

const root = join(__dirname, '..', '..', '..');
const readJson = (path: string) => JSON.parse(readFileSync(join(root, path), 'utf8'));

describe('isValidVersion', () => {
	it('accepts full x.y.z versions', () => {
		expect(isValidVersion('1.14.0')).toBe(true);
		expect(isValidVersion('1.11.0')).toBe(true);
	});

	it('rejects malformed versions', () => {
		expect(isValidVersion('1.14')).toBe(false);
		expect(isValidVersion('v1.14.0')).toBe(false);
		expect(isValidVersion('1.14.0-beta')).toBe(false);
		expect(isValidVersion('')).toBe(false);
	});
});

describe('meetsMinAppVersion', () => {
	it('is false below the minimum', () => {
		expect(meetsMinAppVersion('1.14.0', '1.11.0')).toBe(false);
		expect(meetsMinAppVersion('1.14.0', '1.13.9')).toBe(false);
	});

	it('is true at and above the minimum', () => {
		expect(meetsMinAppVersion('1.14.0', '1.14.0')).toBe(true);
		expect(meetsMinAppVersion('1.14.0', '1.14.1')).toBe(true);
		expect(meetsMinAppVersion('1.14.0', '1.15.0')).toBe(true);
		expect(meetsMinAppVersion('1.14.0', '2.0.0')).toBe(true);
	});
});

describe('Gallery data', () => {
	const items = readJson('src/Gallery/gallery-items.json') as { id: string; minAppVersion?: string }[];
	const gallery = readJson('src/Gallery/gallery.json') as { categories: { id: string; itemIds: string[] }[] };
	const manifest = readJson('manifest.json') as { minAppVersion: string };

	it('every category item resolves to a Gallery item', () => {
		const itemIds = new Set(items.map((item) => item.id));
		for (const category of gallery.categories) {
			for (const itemId of category.itemIds) {
				expect(itemIds.has(itemId), `${category.id}: ${itemId}`).toBe(true);
			}
		}
	});

	it('minAppVersion values are well-formed and above the plugin floor', () => {
		for (const item of items) {
			if (!item.minAppVersion) continue;
			expect(isValidVersion(item.minAppVersion), item.id).toBe(true);
			// at or below the floor, the gate would be dead data
			expect(compareVersions(item.minAppVersion, manifest.minAppVersion), item.id).toBeGreaterThan(0);
		}
	});
});
