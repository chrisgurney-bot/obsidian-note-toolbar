/**
 * Version helpers for Gallery items that need a newer Obsidian.
 */

/** Checks for a full x.y.z version string. */
export function isValidVersion(version: string): boolean {
    return /^\d+\.\d+\.\d+$/.test(version);
}

/**
 * Compares two x.y.z version strings.
 * @returns negative if a < b, 0 if equal, positive if a > b
 */
export function compareVersions(a: string, b: string): number {
    const aParts = a.split('.').map(Number);
    const bParts = b.split('.').map(Number);
    for (let i = 0; i < 3; i++) {
        if (aParts[i] !== bParts[i]) return aParts[i] - bParts[i];
    }
    return 0;
}

/** Checks whether an Obsidian version meets a Gallery item's minimum. */
export function meetsMinAppVersion(minAppVersion: string, appVersion: string): boolean {
    return compareVersions(appVersion, minAppVersion) >= 0;
}
