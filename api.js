import axios from "axios";

const API_BASE = "https://jsonplaceholder.typicode.com";
const DEFAULT_TIMEOUT = 5000; // ms

const client = axios.create({
  baseURL: API_BASE,
  timeout: DEFAULT_TIMEOUT,
  headers: { Accept: "application/json" },
});

async function safeGet(path) {
  try {
    const res = await client.get(path);
    if (!res || !res.data) throw new Error("Invalid response body");
    return res.data;
  } catch (err) {
    // wrap errors with friendly message
    if (err.code === "ECONNABORTED") throw new Error("Request timed out");
    if (err.response) {
      throw new Error(`API returned status ${err.response.status}`);
    }
    throw new Error(`Network or parsing error: ${err.message}`);
  }
}

export async function fetchPosts() {
  return await safeGet("/posts");
}

export async function fetchUsers() {
  return await safeGet("/users");
}
