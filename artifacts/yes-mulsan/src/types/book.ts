export type BookPageSide = "left" | "right";

export type BookItemPosition = {
  x: number;
  y: number;
  width: number;
  rotate?: number;
  zIndex?: number;
};

export type BookSampleItem = {
  id: string;
  name: string;
  image: string;
  category: string;
  href?: string;
  page: BookPageSide;
  position: BookItemPosition;
};

export type BookSpread = {
  id: string;
  title: string;
  subtitle?: string;
  items: BookSampleItem[];
};
