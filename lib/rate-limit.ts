const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 30;
const CLEANUP_INTERVAL_MS = 60 * 1000;
const CLEANUP_SIZE_THRESHOLD = 1000;
const MAX_KEYS = 10_000;

type Window = { startedAt: number; count: number };

function rateLimitKey(ip: string): string {
  if (!ip.includes(":")) return ip;

  try {
    const address = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
    const [head, tail] = address.split("::");
    const left = head ? head.split(":") : [];
    const right = tail ? tail.split(":") : [];
    const groups = tail === undefined
      ? left
      : [...left, ...Array(8 - left.length - right.length).fill("0"), ...right];
    if (groups.length !== 8) return ip;
    if (groups.slice(0, 5).every((group) => Number.parseInt(group, 16) === 0)
      && Number.parseInt(groups[5], 16) === 0xffff) {
      const high = Number.parseInt(groups[6], 16);
      const low = Number.parseInt(groups[7], 16);
      return `${high >> 8}.${high & 255}.${low >> 8}.${low & 255}`;
    }
    return `${groups.slice(0, 4).map((group) => group.padStart(4, "0")).join(":")}/64`;
  } catch {
    return ip;
  }
}

export function getClientIp(headers: Headers): string | null {
  return headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim() || null;
}

export function createRateLimiter({ now = Date.now }: { now?: () => number } = {}) {
  const windows = new Map<string, Window>();
  let lastCleanupAt = now();
  let nextCleanupSize = CLEANUP_SIZE_THRESHOLD;

  return {
    check(ip: string): { allowed: true } | { allowed: false; retryAfter: number } {
      const currentTime = now();
      if (currentTime - lastCleanupAt >= CLEANUP_INTERVAL_MS || windows.size > nextCleanupSize) {
        for (const [key, window] of windows) {
          if (currentTime - window.startedAt >= WINDOW_MS) windows.delete(key);
        }
        lastCleanupAt = currentTime;
        nextCleanupSize = windows.size + CLEANUP_SIZE_THRESHOLD;
      }
      const key = rateLimitKey(ip);
      const window = windows.get(key);
      if (!window || currentTime - window.startedAt >= WINDOW_MS) {
        windows.delete(key);
        windows.set(key, { startedAt: currentTime, count: 1 });
        if (windows.size > MAX_KEYS) {
          const oldestKey = windows.keys().next().value;
          if (oldestKey !== undefined) windows.delete(oldestKey);
        }
        return { allowed: true };
      }
      if (window.count >= MAX_REQUESTS) {
        return {
          allowed: false,
          retryAfter: Math.max(1, Math.ceil((WINDOW_MS - (currentTime - window.startedAt)) / 1000)),
        };
      }
      windows.set(key, { ...window, count: window.count + 1 });
      return { allowed: true };
    },
    size: () => windows.size,
  };
}

// 此計數器只涵蓋單一執行個體，屬盡力而為的防護，並非跨實例的全域限流保證。
export const submissionRateLimiter = createRateLimiter();

export function rateLimitResponse(headers: Headers): Response | null {
  const ip = getClientIp(headers);
  if (!ip) return null;
  const result = submissionRateLimiter.check(ip);
  if (result.allowed) return null;
  return Response.json(
    { error: "rate_limited" },
    { status: 429, headers: { "Retry-After": String(result.retryAfter) } },
  );
}
