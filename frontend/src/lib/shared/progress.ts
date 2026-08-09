const STORAGE_KEY = "sajulog:learned";

function readLearnedIds(): Set<string> {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    try {
        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? new Set(parsed as string[]) : new Set();
    } catch {
        return new Set();
    }
}

function writeLearnedIds(ids: Set<string>): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

export function isLearned(id: string): boolean {
    return readLearnedIds().has(id);
}

export function setLearned(id: string, learned: boolean): void {
    const ids = readLearnedIds();
    if (learned) {
        ids.add(id);
    } else {
        ids.delete(id);
    }
    writeLearnedIds(ids);
}

export function toggleLearned(id: string): boolean {
    const next = !isLearned(id);
    setLearned(id, next);
    return next;
}

export function getLearnedCount(): number {
    return readLearnedIds().size;
}