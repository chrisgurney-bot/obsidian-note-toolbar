/**
 * Tests for the English-only fallback translator used when Obsidian's
 * `i18next` global is unavailable (see createFallbackLocales in
 * src/Settings/NoteToolbarSettings.ts). The fallback only runs in that
 * degraded case, so these tests pin the behaviours the plugin relies on:
 * dotted keys, `{{name}}` interpolation, and plural suffixes.
 */
import { createFallbackLocales } from 'I18n/Locales';
import { describe, expect, it } from 'vitest';

type Resources = Parameters<typeof createFallbackLocales>[0];

const resources = {
	en: {
		'plugin-note-toolbar': {
			greeting: 'Hello {{name}}',
			items_one: '{{count}} item',
			items_other: '{{count}} items',
			nested: { deep: 'Deep value' },
		},
	},
} as unknown as Resources;

const t = createFallbackLocales(resources).getFixedT(null, 'plugin-note-toolbar', null);

describe('createFallbackLocales', () => {
	it('resolves dotted keys', () => {
		expect(t('nested.deep')).toBe('Deep value');
	});

	it('interpolates named values', () => {
		expect(t('greeting', { name: 'Chris' })).toBe('Hello Chris');
	});

	it('selects plural forms by count', () => {
		expect(t('items', { count: 1 })).toBe('1 item');
		expect(t('items', { count: 3 })).toBe('3 items');
	});

	it('returns the key for missing strings', () => {
		expect(t('no.such.key')).toBe('no.such.key');
	});

	it('blanks missing interpolation values instead of throwing', () => {
		expect(t('greeting')).toBe('Hello ');
	});
});
