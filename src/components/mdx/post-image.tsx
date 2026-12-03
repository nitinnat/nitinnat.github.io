import fs from "fs";
import path from "path";
import sharp from "sharp";

const PUBLIC_DIR = path.join(process.cwd(), "public");

// Serves the WebP that copy-assets.js writes next to a content image, with the original's dimensions.
export async function PostImage({ src = "", alt = "" }: { src?: string; alt?: string }) {
  const file = path.join(PUBLIC_DIR, src);
  const size = src.startsWith("/") && fs.existsSync(file) ? await sharp(file).metadata() : undefined;
  const webp = src.replace(/\.(png|jpe?g)$/i, ".webp");

  return (
    <img
      src={size && fs.existsSync(path.join(PUBLIC_DIR, webp)) ? webp : src}
      alt={alt}
      width={size?.width}
      height={size?.height}
      loading="lazy"
      decoding="async"
    />
  );
}
