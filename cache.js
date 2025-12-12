import fs from "fs/promises";

const CACHE_FILE = "./cache.json";
const DEFAULT_TTL_MS = 1000 * 60 * 5; // 5 minutes

export async function readCache() {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf8");
    const data = JSON.parse(raw);
    return data;
  } catch (err) {
    return null; // no cache yet
  }
}

export async function writeCache(payload) {
  const obj = {
    fetchedAt: Date.now(),
    payload,
  };
  await fs.writeFile(CACHE_FILE, JSON.stringify(obj, null, 2), "utf8");
}

export function isCacheFresh(cache, ttl = DEFAULT_TTL_MS) {
  if (!cache || !cache.fetchedAt) return false;
  return Date.now() - cache.fetchedAt < ttl;
}

export async function clearCache() {
  try {
    await fs.unlink(CACHE_FILE);
  } catch (err) {
    // ignore if no file
  }
}
