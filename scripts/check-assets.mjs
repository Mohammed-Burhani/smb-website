import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const assetPattern = /["'`](\/[a-zA-Z0-9_./-]+\.(?:png|jpe?g|svg|gif|webp|avif|ico|mp4))["'`]/gi;

function walk(path) {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const child = join(path, entry.name);
    return entry.isDirectory() ? walk(child) : [child];
  });
}

// A case-sensitive check also catches paths that work on Windows but fail on
// the Linux production filesystem. Only root-relative static asset paths apply.
function existsWithExactCase(asset) {
  let current = join(root, "public");
  for (const part of asset.slice(1).split("/")) {
    if (!readdirSync(current).includes(part)) return false;
    current = join(current, part);
  }
  return statSync(current).isFile();
}

const assets = new Set();
const missing = [];
for (const file of walk(join(root, "app")).filter((file) => /\.(tsx?|jsx?|css)$/.test(file))) {
  const content = readFileSync(file, "utf8");
  for (const [, asset] of content.matchAll(assetPattern)) {
    assets.add(asset);
    if (!existsWithExactCase(asset)) missing.push(`${file}: ${asset}`);
  }
}

if (missing.length > 0) {
  console.error(`Missing or case-mismatched public assets:\n${missing.join("\n")}`);
  process.exitCode = 1;
} else {
  console.log(`Verified ${assets.size} case-sensitive static asset paths.`);
}
