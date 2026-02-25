export type SortOption =
  | "default"
  | "titleAZ"
  | "titleZA"
  | "durationAsc"
  | "durationDesc"
  | "scroreHighest"
  | "scoreLowest";

export type ActiveFilter =
  | "watched"
  | "favorites"
  | "withNotes"
  | "rating"
  | { sort: SortOption };
