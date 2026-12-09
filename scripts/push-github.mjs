#!/usr/bin/env node
/**
 * Push the repo to GitHub using only the REST API — this machine has no git
 * binary (no Xcode command line tools). Creates the repo when missing, then
 * writes one tree, one commit and one ref update.
 *
 *   GITHUB_TOKEN=... node scripts/push-github.mjs [owner/repo]
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const token = process.env.GITHUB_TOKEN;
if (!token) {
  console.error("GITHUB_TOKEN missing");
  process.exit(1);
}
const repoArg = process.argv[2] || "mileagerate2027";
const REPO_NAME = repoArg.includes("/") ? repoArg.split("/")[1] : repoArg;
const BRANCH = "main";

const SKIP_DIRS = new Set([
  "node_modules", ".next", "out", ".home", "screenshots", "lighthouse",
  ".chrome", ".pnpm-store", ".tmp", ".git", ".browsers",
]);
const SKIP_FILES = new Set(["build.log", "verify.log", "verify-live.log", "downloaded-log.csv", ".DS_Store"]);

function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const rel = relative(root, full);
    if (SKIP_DIRS.has(entry) || SKIP_FILES.has(entry)) continue;
    if (rel.startsWith("screenshots/") || rel.startsWith("lighthouse/") || rel.startsWith("lighthouse-live/")) continue;
    const s = statSync(full);
    if (s.isDirectory()) walk(full, acc);
    else acc.push(rel);
  }
  return acc;
}

const API = "https://api.github.com";
const headers = {
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "mileagerate2027-deploy",
  "Content-Type": "application/json",
};

async function api(path, init = {}) {
  const res = await fetch(API + path, { ...init, headers: { ...headers, ...(init.headers || {}) } });
  const text = await res.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = text;
  }
  return { status: res.status, body };
}

const me = await api("/user");
if (me.status !== 200) {
  console.error("auth failed:", me.status, JSON.stringify(me.body).slice(0, 300));
  process.exit(1);
}
const owner = me.body.login;
console.log(`authenticated as ${owner}`);

const repo = await api(`/repos/${owner}/${REPO_NAME}`);
if (repo.status === 404) {
  const created = await api("/user/repos", {
    method: "POST",
    body: JSON.stringify({
      name: REPO_NAME,
      description: "IRS standard mileage rate tracker with free deduction calculators and a private mileage log. Next.js static export, Cloudflare Pages.",
      private: false,
      has_issues: true,
      has_wiki: false,
      auto_init: false,
    }),
  });
  if (![201, 200].includes(created.status)) {
    console.error("create repo failed:", created.status, JSON.stringify(created.body).slice(0, 300));
    process.exit(1);
  }
  console.log("created repo", `${owner}/${REPO_NAME}`);
} else {
  console.log("repo exists", `${owner}/${REPO_NAME}`);
}

const files = walk(root).sort();
console.log(`${files.length} files`);

function isBinary(rel) {
  return /\.(png|jpg|jpeg|webp|gif|ico|woff2?|pdf|zip)$/i.test(rel);
}

const entries = [];
for (const rel of files) {
  const path = rel.split("\\").join("/");
  const buf = readFileSync(join(root, rel));
  if (isBinary(rel)) {
    const blob = await api(`/repos/${owner}/${REPO_NAME}/git/blobs`, {
      method: "POST",
      body: JSON.stringify({ content: buf.toString("base64"), encoding: "base64" }),
    });
    if (blob.status !== 201) {
      console.error("blob failed:", path, blob.status);
      process.exit(1);
    }
    entries.push({ path, mode: "100644", type: "blob", sha: blob.body.sha });
    console.log("  blob", path);
  } else {
    entries.push({ path, mode: "100644", type: "blob", content: buf.toString("utf8") });
  }
}

// tree entries with inline content: one request for the whole tree
const tree = await api(`/repos/${owner}/${REPO_NAME}/git/trees`, {
  method: "POST",
  body: JSON.stringify({ tree: entries }),
});
if (tree.status !== 201) {
  console.error("tree failed:", tree.status, JSON.stringify(tree.body).slice(0, 400));
  process.exit(1);
}
console.log("tree", tree.body.sha.slice(0, 8), `(${entries.length} entries)`);

const ref = await api(`/repos/${owner}/${REPO_NAME}/git/ref/heads/${BRANCH}`);
const parents = ref.status === 200 ? [ref.body.object.sha] : [];
const commitMessage = `MileageRate2027: rate tracker, calculators, mileage log\n\nIRS rates verified 2026-12-09 against IRS.gov. Static Next.js export,\nCloudflare Pages deploy, 12 indexable pages, Lighthouse mobile 94-96.`;

const commit = await api(`/repos/${owner}/${REPO_NAME}/git/commits`, {
  method: "POST",
  body: JSON.stringify({
    message: commitMessage,
    tree: tree.body.sha,
    parents,
    author: { name: "MileageRate2027", email: `${owner}@users.noreply.github.com` },
  }),
});
if (commit.status !== 201) {
  console.error("commit failed:", commit.status, JSON.stringify(commit.body).slice(0, 400));
  process.exit(1);
}

if (parents.length) {
  const upd = await api(`/repos/${owner}/${REPO_NAME}/git/refs/heads/${BRANCH}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.body.sha, force: false }),
  });
  if (upd.status !== 200) {
    console.error("ref update failed:", upd.status, JSON.stringify(upd.body).slice(0, 300));
    process.exit(1);
  }
} else {
  const created = await api(`/repos/${owner}/${REPO_NAME}/git/refs`, {
    method: "POST",
    body: JSON.stringify({ ref: `refs/heads/${BRANCH}`, sha: commit.body.sha }),
  });
  if (created.status !== 201) {
    console.error("ref create failed:", created.status, JSON.stringify(created.body).slice(0, 300));
    process.exit(1);
  }
}

console.log(`pushed: https://github.com/${owner}/${REPO_NAME}/commit/${commit.body.sha}`);
console.log(`repo:   https://github.com/${owner}/${REPO_NAME}`);
