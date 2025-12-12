#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";
import { fetchPosts, fetchUsers } from "./api.js";
import { readCache, writeCache, isCacheFresh, clearCache } from "./cache.js";

const program = new Command();
program
  .name("jsonplaceholder-cli")
  .description("Small CLI to fetch and view JSONPlaceholder data");

async function ensureData(force = false) {
  const cache = await readCache();
  if (!force && isCacheFresh(cache)) return cache.payload;

  try {
    const [posts, users] = await Promise.all([fetchPosts(), fetchUsers()]);

    // Basic validation
    if (!Array.isArray(posts) || !Array.isArray(users))
      throw new Error("One of the endpoints returned malformed data");

    const payload = { posts, users };
    await writeCache(payload);
    return payload;
  } catch (err) {
    // If we have stale cache, return it with a warning
    if (cache && cache.payload) {
      console.warn(
        chalk.yellow(
          "Warning: failed to refresh cache, using stale data:",
          err.message
        )
      );
      return cache.payload;
    }
    throw err; // nothing to fall back to
  }
}

program
  .command("list")
  .description("List posts with optional filters")
  .option("-u, --user <userId>", "filter by userId")
  .option("-t, --title <text>", "filter by title containing text")
  .option("-l, --limit <n>", "limit number of results", parseInt)
  .action(async (opts) => {
    try {
      const data = await ensureData();
      let posts = data.posts;

      if (opts.user) {
        const userId = Number(opts.user);
        if (Number.isNaN(userId)) {
          console.error(chalk.red("user must be a number"));
          process.exit(1);
        }
        posts = posts.filter((p) => p.userId === userId);
      }

      if (opts.title) {
        const q = opts.title.toLowerCase();
        posts = posts.filter((p) => String(p.title).toLowerCase().includes(q));
      }

      if (opts.limit) {
        posts = posts.slice(0, opts.limit);
      }

      posts.forEach((p) => {
        console.log(chalk.bold(`#${p.id}`), `user:${p.userId}`);
        console.log(p.title);
        console.log(p.body.split("\n")[0]);
        console.log("---");
      });

      console.log(chalk.green(`Displayed ${posts.length} posts`));
    } catch (err) {
      console.error(chalk.red("Error:"), err.message);
      process.exit(1);
    }
  });

program
  .command("show <id>")
  .description("Show detailed view for a single post by ID")
  .action(async (id) => {
    try {
      const data = await ensureData();
      const pid = Number(id);
      if (Number.isNaN(pid)) {
        console.error(chalk.red("id must be a number"));
        process.exit(1);
      }
      const post = data.posts.find((p) => p.id === pid);
      if (!post) {
        console.error(chalk.red(`No post found with id ${pid}`));
        process.exit(1);
      }
      const user = data.users.find((u) => u.id === post.userId) || {
        name: "Unknown",
      };

      console.log(chalk.bold(`Post #${post.id} — ${post.title}`));
      console.log(`Author: ${user.name} (id: ${post.userId})`);
      console.log("");
      console.log(post.body);
    } catch (err) {
      console.error(chalk.red("Error:"), err.message);
      process.exit(1);
    }
  });

program
  .command("refresh-cache")
  .description("Force refresh the local cache from the API")
  .action(async () => {
    try {
      await ensureData(true);
      console.log(chalk.green("Cache refreshed"));
    } catch (err) {
      console.error(chalk.red("Failed to refresh cache:"), err.message);
      process.exit(1);
    }
  });

program
  .command("clear-cache")
  .description("Remove local cache file")
  .action(async () => {
    try {
      await clearCache();
      console.log(chalk.green("Cache cleared"));
    } catch (err) {
      console.error(chalk.red("Failed to clear cache:"), err.message);
      process.exit(1);
    }
  });

program.parse(process.argv);

// show help if no args
if (!process.argv.slice(2).length) {
  program.outputHelp();
}
