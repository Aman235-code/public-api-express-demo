import express from "express";
import axios from "axios";
import fs from "fs/promises";

const app = express();
const PORT = 4000;

const API_BASE = "https://jsonplaceholder.typicode.com";
const CACHE_FILE = "./cache.json";
const TTL = 5 * 60 * 1000; // 5 minutes

// -------------------- Cache Helpers --------------------
async function readCache() {
  try {
    const raw = await fs.readFile(CACHE_FILE, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function writeCache(payload) {
  const data = { fetchedAt: Date.now(), payload };
  await fs.writeFile(CACHE_FILE, JSON.stringify(data, null, 2));
}

function isFresh(cache) {
  return cache && Date.now() - cache.fetchedAt < TTL;
}

// -------------------- Main Fetching Logic --------------------
async function fetchData(forceRefresh = false) {
  const cache = await readCache();

  // Return fresh cache unless forceRefresh is true
  if (!forceRefresh && isFresh(cache)) {
    return cache.payload;
  }

  try {
    const [postsRes, usersRes] = await Promise.all([
      axios.get(`${API_BASE}/posts`, { timeout: 5000 }),
      axios.get(`${API_BASE}/users`, { timeout: 5000 }),
    ]);

    if (!Array.isArray(postsRes.data) || !Array.isArray(usersRes.data)) {
      throw new Error("Malformed API response");
    }

    const payload = { posts: postsRes.data, users: usersRes.data };
    await writeCache(payload);
    return payload;
  } catch (err) {
    if (cache) {
      console.warn("API failed. Using stale cache.");
      return cache.payload;
    }
    throw new Error(`Failed to fetch API: ${err.message}`);
  }
}

// -------------------- Routes --------------------

// List posts + filters
app.get("/posts", async (req, res) => {
  try {
    const data = await fetchData();
    let posts = data.posts;

    if (req.query.userId) {
      const userId = Number(req.query.userId);
      posts = posts.filter((p) => p.userId === userId);
    }

    if (req.query.search) {
      const key = req.query.search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(key) ||
          p.body.toLowerCase().includes(key)
      );
    }

    if (req.query.limit) {
      posts = posts.slice(0, Number(req.query.limit));
    }

    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Single post
app.get("/posts/:id", async (req, res) => {
  try {
    const data = await fetchData();
    const id = Number(req.params.id);

    const post = data.posts.find((p) => p.id === id);
    if (!post) return res.status(404).json({ error: "Post not found" });

    const user = data.users.find((u) => u.id === post.userId);

    res.json({
      ...post,
      author: user?.name || "Unknown",
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Refresh cache (POST method)
app.post("/refresh", async (req, res) => {
  try {
    await fetchData(true);
    res.json({ message: "Cache refreshed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// List all users
app.get("/users", async (req, res) => {
  try {
    const data = await fetchData();
    res.json(data.users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Single user details
app.get("/users/:id", async (req, res) => {
  try {
    const data = await fetchData();
    const id = Number(req.params.id);
    const user = data.users.find((u) => u.id === id);

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- Start Server --------------------
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`));
