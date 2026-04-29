import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const portfolioItemsTable = pgTable("portfolio_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  slug: text("slug"),
  labelType: text("label_type").notNull(),
  productType: text("product_type").notNull(),
  productionMethod: text("production_method").notNull(),
  usePosition: text("use_position"),
  imageUrl: text("image_url"),
  description: text("description").notNull().default(""),
  detailDescription: text("detail_description"),
  tags: text("tags").array().notNull().default([]),
  isFeatured: boolean("is_featured").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const portfolioImagesTable = pgTable("portfolio_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  portfolioItemId: uuid("portfolio_item_id").notNull().references(() => portfolioItemsTable.id, { onDelete: "cascade" }),
  imageUrl: text("image_url").notNull(),
  altText: text("alt_text"),
  sortOrder: integer("sort_order").notNull().default(0),
});

export type PortfolioItem = typeof portfolioItemsTable.$inferSelect;
export type PortfolioImage = typeof portfolioImagesTable.$inferSelect;
