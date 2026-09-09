/**
 * Generator: src/lib/deep-seed/gallery.ts
 * -----------------------------------------
 * Extracts the CATEGORIES + GALLERY_ITEMS array literals from
 * src/app/gallery/page.tsx and the home galleryItems array literal
 * from src/components/sections/Gallery.tsx, then emits an alias-free
 * deep-seed content module with the EXACT verbatim data (zero loss).
 *
 * Run:  node scripts/gen-gallery-module.mjs
 * Output: src/lib/deep-seed/gallery.ts   (printed item counts)
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pagePath = join(root, "src/app/gallery/page.tsx");
const homePath = join(root, "src/components/sections/Gallery.tsx");
const outPath = join(root, "src/lib/deep-seed/gallery.ts");

const pageSrc = readFileSync(pagePath, "utf8");
const homeSrc = readFileSync(homePath, "utf8");

/**
 * Extracts a `const NAME = [ ... ];` array literal (string/bracket aware)
 * and returns the evaluated JavaScript array. Content is static project
 * data, so eval here is safe and preserves the data verbatim.
 */
function extractArrayConst(src, name) {
  const marker = `const ${name} =`;
  const startIdx = src.indexOf(marker);
  if (startIdx === -1) throw new Error(`const ${name} not found in source`);
  const arrStart = src.indexOf("[", startIdx + marker.length);
  let depth = 0;
  let inStr = false;
  let strCh = "";
  let end = -1;
  for (let i = arrStart; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === strCh) inStr = false;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === "`") {
      inStr = true;
      strCh = ch;
      continue;
    }
    if (ch === "[") depth++;
    else if (ch === "]") {
      depth--;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end === -1) throw new Error(`could not close array literal for ${name}`);
  // eslint-disable-next-line no-eval
  return eval(src.slice(arrStart, end));
}

const categories = extractArrayConst(pageSrc, "CATEGORIES");
const pageItems = extractArrayConst(pageSrc, "GALLERY_ITEMS");
const homeItems = extractArrayConst(homeSrc, "galleryItems");

const out = `/**
 * Deep-seed content module: GALLERY.
 * -----------------------------------
 * GENERATED FILE — do not edit by hand.
 * Regenerate with:  node scripts/gen-gallery-module.mjs
 *
 * Sources (verbatim, zero-loss):
 *   - src/app/gallery/page.tsx           (CATEGORIES + GALLERY_ITEMS)
 *   - src/components/sections/Gallery.tsx (home galleryItems, ids 2-7)
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export interface GalleryCategory {
  /** Raw string values copied verbatim from gallery/page.tsx CATEGORIES. */
}

export const galleryCategories: string[] = ${JSON.stringify(categories, null, 2)};

export interface GalleryPageItem {
  id: number;
  type: "image" | "video";
  title: string;
  category: string;
  src: string;
  description: string;
}

export const galleryPageItems: GalleryPageItem[] = ${JSON.stringify(pageItems, null, 2)};

export interface HomeGalleryItem {
  id: number;
  title: string;
  category: string;
  img: string;
  span: string;
}

/** Home-page feature grid items (rendered by src/components/sections/Gallery.tsx). */
export const homeGalleryItems: HomeGalleryItem[] = ${JSON.stringify(homeItems, null, 2)};
`;

writeFileSync(outPath, out, "utf8");
console.log(
  `OK  wrote ${outPath}\n    categories=${categories.length}  pageItems=${pageItems.length}  homeItems=${homeItems.length}`
);
