import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 10;
const MAX_ENTRIES = 5000;

const requests = new Map<string, { count: number; expiresAt: number }>();

export const allowImageUpload = (key: string): boolean => {
    const now = Date.now();

    for (const [id, entry] of requests) {
        if (entry.expiresAt <= now) requests.delete(id);
    }

    const existing = requests.get(key);
    if (!existing) {
        if (requests.size >= MAX_ENTRIES) return false;
        requests.set(key, { count: 1, expiresAt: now + WINDOW_MS });
        return true;
    }
    if (existing.count >= MAX_REQUESTS) return false;

    existing.count += 1;
    return true;
};