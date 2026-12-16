import { getLanguage } from "obsidian";

// *****************************************************************************
// TRANSLATIONS
// 
// Language codes used by Obsidian per:
// https://github.com/obsidianmd/obsidian-translations?tab=readme-ov-file#existing-languages
// *****************************************************************************

import * as de from 'I18n/de.json';
import * as en from 'I18n/en.json';
import * as ja from 'I18n/ja.json';
import * as uk from 'I18n/uk.json';
import * as zh_CN from 'I18n/zh-CN.json';

// CLI translations, merged into the same namespace below
import * as cliDe from 'I18n/cli/de.json';
import * as cliEn from 'I18n/cli/en.json';
import * as cliJa from 'I18n/cli/ja.json';
import * as cliUk from 'I18n/cli/uk.json';
import * as cliZhCN from 'I18n/cli/zh-CN.json';

// Gallery translations, merged into the same namespace below
import * as galleryDe from 'I18n/gallery/de.json';
import * as galleryEn from 'I18n/gallery/en.json';
import * as galleryJa from 'I18n/gallery/ja.json';
import * as galleryUk from 'I18n/gallery/uk.json';
import * as galleryZhCN from 'I18n/gallery/zh-CN.json';

// used to validate internal translation keys
type DottedKeys<T> = {
	[K in keyof T & string]: T[K] extends Record<string, unknown> ? `${K}.${DottedKeys<T[K]>}` : K;
}[keyof T & string];

export type TranslationKey = DottedKeys<typeof en> | DottedKeys<typeof galleryEn> | DottedKeys<typeof cliEn> | `plugin.${string}` | `setting.whats-new.${string}` | `gallery.${string}` | `cli.${string}`;

// not every language file has a top-level `cli` object, so this reads it optionally
const cliFor = (base: Record<string, unknown>, file: { cli: Record<string, unknown> }) => ({ ...((base.cli as Record<string, unknown> | undefined) ?? {}), ...file.cli });

const localeResources = {
	de: { 'plugin-note-toolbar': { ...de, gallery: { ...de.gallery, ...galleryDe.gallery }, cli: cliFor(de, cliDe) } }, // German
	en: { 'plugin-note-toolbar': { ...en, gallery: { ...en.gallery, ...galleryEn.gallery }, cli: cliFor(en, cliEn) } }, // English
	ja: { 'plugin-note-toolbar': { ...ja, gallery: { ...ja.gallery, ...galleryJa.gallery }, cli: cliFor(ja, cliJa) } }, // Japanese
	uk: { 'plugin-note-toolbar': { ...uk, gallery: { ...uk.gallery, ...galleryUk.gallery }, cli: cliFor(uk, cliUk) } }, // Ukrainian
	zh: { 'plugin-note-toolbar': { ...zh_CN, gallery: { ...zh_CN.gallery, ...galleryZhCN.gallery }, cli: cliFor(zh_CN, cliZhCN) } } // Chinese Simplified
};

type LocaleResources = typeof localeResources;

/** Minimal shape of the i18next instance this plugin uses. */
interface LocalesLike {
	init(): Promise<void>;
	getFixedT(lng: string | null, ns: string | null, keyPrefix?: string | null): (key: string, ...args: unknown[]) => string;
}

/**
 * Creates a minimal English-only translator from the bundled resources, used
 * only if Obsidian's `i18next` global is unavailable. Exported for tests.
 * @param resources locale resources to read English strings from
 * @returns a translator supporting dotted keys, `{{name}}` interpolation,
 * and `_one`/`_other` plural suffixes
 */
export function createFallbackLocales(resources: LocaleResources): LocalesLike {
	const enResources = resources.en['plugin-note-toolbar'] as Record<string, unknown>;
	const lookup = (key: string): string | undefined => {
		let node: unknown = enResources;
		for (const part of key.split('.')) {
			if (!node || typeof node !== 'object') return undefined;
			node = (node as Record<string, unknown>)[part];
		}
		return typeof node === 'string' ? node : undefined;
	};
	return {
		init: () => Promise.resolve(),
		getFixedT: () => (key: string, ...args: unknown[]) => {
			const values = (args[0] && typeof args[0] === 'object') ? args[0] as Record<string, unknown> : {};
			const count = typeof values.count === 'number' ? values.count : undefined;
			const text = (count !== undefined ? lookup(`${key}_${count === 1 ? 'one' : 'other'}`) : undefined) ?? lookup(key) ?? key;
			return text.replace(/\{\{\s*([\w-]+)\s*\}\}/g, (_match, name: string) => {
				const value = values[name];
				return (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') ? String(value) : '';
			});
		}
	};
}

/*
 * Create a new i18next instance that will be garbage-collected once the
 * plugin is unloaded. The host `i18next` global is an Obsidian internal:
 * resolve it defensively so its absence degrades to English strings
 * instead of preventing the plugin from loading.
 */
function createLocales(): LocalesLike {
	const host = (window as unknown as Record<string, unknown>).i18next as typeof i18next | undefined;
	try {
		if (host?.createInstance) {
			return host.createInstance({
				lng: getLanguage(),
				fallbackLng: 'en',
				returnEmptyString: false, // treat empty strings as missing, so they fall back to EN
				resources: localeResources
			});
		}
	}
	catch {
		// fall through to the bundled fallback below
	}
	return createFallbackLocales(localeResources);
}

/** Owns the plugin i18next instance and its typed translation function. */
export class Locales {
	readonly t: (key: TranslationKey, ...args: unknown[]) => string;

	constructor() {
		const locales = createLocales();
		void locales.init();
		this.t = locales.getFixedT(null, 'plugin-note-toolbar', null); // typed translation function; Obsidian's string-accepting function safely serves the narrower TranslationKey type
	}
}

const locales = new Locales();

export const t = locales.t;
