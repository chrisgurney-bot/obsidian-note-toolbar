/**
 * Plugin-owned identity keys for views.
 *
 * Render bookkeeping needs an opaque, stable-per-view token to tell leaves
 * apart. It previously used `leaf.id`, an Obsidian internal: if that ID
 * disappears, every leaf showing the same file collapses to one render key
 * and stale/duplicate toolbars return. A WeakMap counter provides the same
 * uniqueness with no Obsidian dependence, and entries are garbage-collected
 * with their views.
 */
const viewKeys = new WeakMap<object, number>();
let nextViewKey = 1;

/**
 * Returns a stable numeric key for the given view object, assigning one on
 * first use. Distinct view objects always get distinct keys.
 * @param view view (or any object) to key
 * @returns the view's key
 */
export function getViewKey(view: object): number {
	let key = viewKeys.get(view);
	if (key === undefined) {
		key = nextViewKey++;
		viewKeys.set(view, key);
	}
	return key;
}
