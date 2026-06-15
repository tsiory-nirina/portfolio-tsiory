export type DesignCategory = "logo" | "poster" | "branding" | "packaging";

export interface DesignItem {
  id: string;
  title: string;
  description: string;
  category: DesignCategory;
  gradient: string;
  aspectRatio: "square" | "portrait" | "landscape";
  year: string;
  /** Images empilées pour l’aperçu (ex. symbole + wordmark) */
  previewImages?: string[];
  /** Variantes affichées dans la modale */
  galleryImages?: string[];
  imageBg?: string;
}

export interface DesignFilter {
  id: string;
  label: string;
  value: DesignCategory | "all";
}
