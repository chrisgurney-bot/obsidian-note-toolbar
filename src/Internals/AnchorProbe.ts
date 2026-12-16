import { ItemView, MarkdownView, Platform } from "obsidian";
import type NoteToolbarPlugin from "main";

/**
 * Runtime probe for the Obsidian DOM landmarks toolbar placement depends on.
 *
 * CSS and placement failures in this plugin are silent by nature: when
 * Obsidian renames or restructures a landmark (as in 1.16's native chrome
 * and `.cm-sizer` grid changes), toolbars go missing or misplaced with no
 * error anywhere. This probe checks the load-bearing anchors and logs one
 * debug line per missing anchor per session, converting silent failure into
 * a diagnosable signal. It never throws and never blocks rendering.
 */
const warnedAnchors = new Set<string>();

function warnOnce(ntb: NoteToolbarPlugin, anchor: string, detail: string): void {
	if (warnedAnchors.has(anchor)) return;
	warnedAnchors.add(anchor);
	ntb.debug(`> AnchorProbe: ${anchor} not found (${detail}); related toolbar placement may be degraded`);
}

/**
 * Checks the Obsidian DOM anchors toolbar placement relies on, logging a
 * one-time debug warning for each that is missing. Safe to call on layout
 * ready and on theme changes.
 * @param ntb plugin instance
 */
export function probeObsidianAnchors(ntb: NoteToolbarPlugin): void {
	try {
		const view = ntb.app.workspace.getActiveViewOfType(ItemView);
		if (view instanceof MarkdownView) {
			if (!view.containerEl.querySelector('.view-header')) {
				warnOnce(ntb, '.view-header', 'active markdown view');
			}
			// Properties renders a container when the note has frontmatter;
			// Below Properties placement anchors on it
			const frontmatter = view.file ? ntb.app.metadataCache.getFileCache(view.file)?.frontmatter : undefined;
			if (frontmatter && Object.keys(frontmatter).length > 0 && !view.containerEl.querySelector('.metadata-container')) {
				warnOnce(ntb, '.metadata-container', 'note has frontmatter');
			}
		}
		if (Platform.isPhone && !activeDocument.querySelector('.mobile-navbar')) {
			warnOnce(ntb, '.mobile-navbar', 'phone');
		}
		// TypeScript branches on Platform.isPhone while CSS branches on the
		// body class; warn if Obsidian ever classifies a device differently
		if (activeDocument.body.classList.contains('is-phone') !== Platform.isPhone) {
			warnOnce(ntb, 'body.is-phone', `Platform.isPhone is ${Platform.isPhone}`);
		}
	}
	catch {
		// the probe must never break rendering
	}
}
