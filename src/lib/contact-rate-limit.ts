import "server-only";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MAX_ENTRIES = 5000;

const requests = new Map<string, { count: number; expiresAt: number }>();

export const allowContactRequest = (ip: string) => {
    const now = Date.now();

    for (const [key, entry] of requests) {
        if (entry.expiresAt <= now) requests.delete(key);
    }

    const existing = requests.get(ip);

    if (existing) {
        if (existing.count >= MAX_REQUESTS) return false;
        existing.count++;
        return true;
    }

    if (requests.size >= MAX_ENTRIES) return false;

    requests.set(ip, { count: 1, expiresAt: now + WINDOW_MS });
    return true;
};