/**
 * Tests for the cross-window `isInstanceOf` replacement for Obsidian's
 * deprecated `instanceOf` (see src/Utils/Utils.ts).
 *
 * The cases that matter are the pop-out-window ones: an object created by
 * another window's constructors must still test true against the caller's
 * constructor of the same name, which plain `instanceof` gets wrong.
 */
import { describe, expect, it } from 'vitest';
import { isInstanceOf } from 'Utils/Utils';

// same-named constructors from two different "windows"
const MainHTMLElement = class HTMLElement {};
const PopoutHTMLElement = class HTMLElement {};
const PopoutHTMLSpanElement = class HTMLSpanElement extends PopoutHTMLElement {};
const MainMouseEvent = class MouseEvent {};
const PopoutMouseEvent = class MouseEvent {};

const inWindow = (obj: object, win: Record<string, unknown>) =>
	Object.assign(obj, { ownerDocument: { defaultView: win } });

describe('isInstanceOf', () => {
	it('matches same-window instances', () => {
		const node = inWindow(new MainHTMLElement(), { HTMLElement: MainHTMLElement });
		expect(isInstanceOf(node, MainHTMLElement)).toBe(true);
	});

	it('matches pop-out-window instances via ownerDocument', () => {
		const node = inWindow(new PopoutHTMLElement(), { HTMLElement: PopoutHTMLElement });
		// plain instanceof against the main window's class would fail here
		expect(node instanceof MainHTMLElement).toBe(false);
		expect(isInstanceOf(node, MainHTMLElement)).toBe(true);
	});

	it('matches pop-out subclasses via ownerDocument', () => {
		const node = inWindow(new PopoutHTMLSpanElement(), {
			HTMLElement: PopoutHTMLElement,
			HTMLSpanElement: PopoutHTMLSpanElement,
		});
		expect(isInstanceOf(node, MainHTMLElement)).toBe(true);
	});

	it('matches pop-out events via view', () => {
		const event = Object.assign(new PopoutMouseEvent(), {
			view: { MouseEvent: PopoutMouseEvent },
		});
		expect(isInstanceOf(event, MainMouseEvent)).toBe(true);
	});

	it('rejects non-instances and empty values', () => {
		const node = inWindow(new MainHTMLElement(), { HTMLElement: MainHTMLElement, MouseEvent: MainMouseEvent });
		expect(isInstanceOf(node, MainMouseEvent)).toBe(false);
		expect(isInstanceOf({}, MainHTMLElement)).toBe(false);
		expect(isInstanceOf(null, MainHTMLElement)).toBe(false);
		expect(isInstanceOf(undefined, MainHTMLElement)).toBe(false);
		expect(isInstanceOf('text', MainHTMLElement)).toBe(false);
	});

	it('falls back to the given constructor when the window lacks it', () => {
		const node = inWindow(new MainHTMLElement(), {});
		expect(isInstanceOf(node, MainHTMLElement)).toBe(true);
		const popoutNode = inWindow(new PopoutHTMLElement(), {});
		expect(isInstanceOf(popoutNode, MainHTMLElement)).toBe(false);
	});
});
