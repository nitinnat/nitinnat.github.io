const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const sourceDir = path.join(process.cwd(), "content/assets");
const targetDir = path.join(process.cwd(), "public/assets");
// Photos are published by optimize-photos.js.
const photosDir = path.join(sourceDir, "photos");
const RASTER = /\.(png|jpe?g)$/i;
const conversions = [];

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) {
    console.log("No assets directory found, skipping asset copy.");
    return;
  }

  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (srcPath === photosDir) continue;

    if (entry.isDirectory()) {
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      // post-image.tsx serves the WebP when it exists.
      if (RASTER.test(entry.name) && !fs.existsSync(srcPath.replace(RASTER, ".webp"))) {
        conversions.push(sharp(srcPath).webp({ quality: 82 }).toFile(destPath.replace(RASTER, ".webp")));
      }
    }
  }
}

copyRecursive(sourceDir, targetDir);
Promise.all(conversions)
  .then(() => console.log(`Assets (except photos) copied from content/assets to public/assets, ${conversions.length} with a WebP copy`))
  .catch((error) => {
    console.error("[copy-assets] WebP conversion failed:", error);
    process.exit(1);
  });
