/**
 * Tests for AdapterManager's tolerance of missing Obsidian plugin
 * registries. `app.plugins` and `app.internalPlugins` are Obsidian
 * internals read on the plugin-load path; if either moves, detection must
 * degrade to "not available" instead of throwing during load.
 */
import AdapterManager from 'Adapters/AdapterManager';
import type NoteToolbarPlugin from 'main';
import { describe, expect, it, vi } from 'vitest';

function makeManager(app: unknown): AdapterManager {
	return new AdapterManager({ app } as unknown as NoteToolbarPlugin);
}

describe('AdapterManager.checkPlugins', () => {
	it('tolerates missing registries', () => {
		const manager = makeManager({});
		expect(() => manager.checkPlugins()).not.toThrow();
		expect(manager.hasPlugin('dataview')).toBe(false);
		expect(manager.isInternalPluginEnabled('file-explorer')).toBe(false);
	});

	it('detects present plugins and enabled core plugins', () => {
		const manager = makeManager({
			plugins: { plugins: { dataview: {} } },
			internalPlugins: { plugins: { 'file-explorer': { enabled: true } } },
		});
		manager.checkPlugins();
		expect(manager.hasPlugin('dataview')).toBe(true);
		expect(manager.hasPlugin('js-engine')).toBe(false);
		expect(manager.isInternalPluginEnabled('file-explorer')).toBe(true);
		expect(manager.isInternalPluginEnabled('webviewer')).toBe(false);
	});
});

describe('AdapterManager.revealInFileExplorer', () => {
	const file = { path: 'folder' } as never;

	it('reveals through the core plugin when available', () => {
		const revealInFolder = vi.fn();
		const manager = makeManager({
			internalPlugins: { getEnabledPluginById: () => ({ revealInFolder }) },
		});
		expect(manager.revealInFileExplorer(file)).toBe(true);
		expect(revealInFolder).toHaveBeenCalledWith(file);
	});

	it('returns false when File Explorer is unavailable', () => {
		const manager = makeManager({
			internalPlugins: { getEnabledPluginById: () => undefined },
		});
		expect(manager.revealInFileExplorer(file)).toBe(false);
	});

	it('returns false when the registry itself is missing', () => {
		const manager = makeManager({});
		expect(manager.revealInFileExplorer(file)).toBe(false);
	});

	it('returns false instead of throwing when the internal call throws', () => {
		const manager = makeManager({
			internalPlugins: {
				getEnabledPluginById: () => ({
					revealInFolder: () => { throw new Error('internal changed'); },
				}),
			},
		});
		expect(manager.revealInFileExplorer(file)).toBe(false);
	});
});
