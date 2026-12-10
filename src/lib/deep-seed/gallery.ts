/**
 * Deep-seed content module: GALLERY.
 * -----------------------------------
 * Cleared so all gallery filters and photos/videos are managed dynamically
 * via the admin panel (`/admin/collections/galleryItems`).
 *
 * Alias-free module — importable by Node (--experimental-strip-types)
 * and the Next.js runtime alike.
 */

export const galleryCategories: string[] = [];

export interface GalleryPageItem {
  id: number;
  type: "image" | "video";
  title: string;
  category: string;
  src: string;
  description: string;
}

export const galleryPageItems: GalleryPageItem[] = [];

export interface HomeGalleryItem {
  id: number;
  title: string;
  category: string;
  img: string;
  span: string;
}

export const homeGalleryItems: HomeGalleryItem[] = [];
