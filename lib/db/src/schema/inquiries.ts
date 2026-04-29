import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const inquiriesTable = pgTable("inquiries", {
  id: uuid("id").primaryKey().defaultRandom(),
  inquiryNumber: text("inquiry_number").notNull().unique(),
  companyName: text("company_name").notNull(),
  brandName: text("brand_name"),
  managerName: text("manager_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  labelTypes: text("label_types").array().notNull().default([]),
  productTypes: text("product_types").array().notNull().default([]),
  sizeText: text("size_text"),
  quantityText: text("quantity_text").notNull(),
  material: text("material"),
  colorCount: text("color_count"),
  foldingMethod: text("folding_method"),
  sewingPosition: text("sewing_position"),
  dueDate: text("due_date"),
  designFileStatus: text("design_file_status").notNull(),
  message: text("message"),
  adminMemo: text("admin_memo"),
  privacyAgreed: boolean("privacy_agreed").notNull().default(false),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const inquiryFilesTable = pgTable("inquiry_files", {
  id: uuid("id").primaryKey().defaultRandom(),
  inquiryId: uuid("inquiry_id").notNull().references(() => inquiriesTable.id, { onDelete: "cascade" }),
  fileName: text("file_name").notNull(),
  fileUrl: text("file_url").notNull(),
  filePath: text("file_path"),
  fileType: text("file_type"),
  fileSize: integer("file_size"),
  uploadedAt: timestamp("uploaded_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Inquiry = typeof inquiriesTable.$inferSelect;
export type InquiryFile = typeof inquiryFilesTable.$inferSelect;
