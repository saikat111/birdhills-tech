const fs = require("fs");
const path = require("path");

function copyDirSafe(src, dest) {
  try {
    if (!fs.existsSync(src)) return;
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    const entries = fs.readdirSync(src, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        copyDirSafe(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    }
    console.log(`[sync-assets] Synced directory ${src} -> ${dest}`);
  } catch (err) {
    console.warn(`[sync-assets] Notice: Could not copy dir ${src} -> ${dest}:`, err.message);
  }
}

function main() {
  const rootDir = path.resolve(__dirname, "..");
  const standaloneDir = path.join(rootDir, ".next", "standalone");

  // Sync public and .next/static assets into standalone output when present
  if (fs.existsSync(standaloneDir)) {
    copyDirSafe(path.join(rootDir, "public"), path.join(standaloneDir, "public"));
    copyDirSafe(path.join(rootDir, ".next", "static"), path.join(standaloneDir, ".next", "static"));
  }
}

main();
