import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import type { ArticleBlock } from "@/lib/content";

export type PostContentType = "article" | "news";
export type PostStatus = "draft" | "published";
export type InquiryStatus = "new" | "replied" | "archived";
export type AdminRole = "admin" | "editor";
export type ClientLogoStyle =
  | "pill"
  | "bubble"
  | "arc"
  | "box"
  | "dot"
  | "underline";
export type ProjectCategory =
  | "Digital Presence"
  | "Performance & Growth"
  | "Creative Solutions";
export interface ProjectMetric {
  label: string;
  value: string;
}

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role").$type<AdminRole>().notNull().default("admin"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const posts = pgTable("posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  slug: text("slug").notNull().unique(),
  contentType: text("content_type")
    .$type<PostContentType>()
    .notNull()
    .default("article"),
  status: text("status").$type<PostStatus>().notNull().default("draft"),
  featured: boolean("featured").notNull().default(false),

  // English (default)
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  body: jsonb("body").$type<ArticleBlock[]>().notNull().default([]),

  // Bahasa Indonesia
  titleId: text("title_id").notNull(),
  excerptId: text("excerpt_id").notNull(),
  bodyId: jsonb("body_id").$type<ArticleBlock[]>().notNull().default([]),

  // Display metadata
  type: text("type").notNull().default("Article"),
  categories: jsonb("categories").$type<string[]>().notNull().default([]),
  date: text("date").notNull(), // ISO YYYY-MM-DD
  readingMinutes: integer("reading_minutes").notNull().default(5),
  author: text("author").notNull().default("Tim Agats"),
  palette: jsonb("palette")
    .$type<[string, string]>()
    .notNull()
    .default(["#0f7a55", "#1d2b25"]),
  photo: text("photo"),
  sources: jsonb("sources").$type<string[]>().notNull().default([]),

  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const inquiries = pgTable("inquiries", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  message: text("message").notNull(),
  status: text("status").$type<InquiryStatus>().notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const clients = pgTable("clients", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  style: text("style").$type<ClientLogoStyle>().notNull().default("pill"),
  logoUrl: text("logo_url"),
  websiteUrl: text("website_url"),
  industry: text("industry").notNull().default(""),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const projects = pgTable("projects", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category")
    .$type<ProjectCategory>()
    .notNull()
    .default("Digital Presence"),
  summary: text("summary").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  palette: jsonb("palette")
    .$type<[string, string, string]>()
    .notNull()
    .default(["#DCECE4", "#B8D9CA", "#0F7A55"]),
  photo: text("photo"),
  accentLabel: text("accent_label").notNull().default("CASE STUDY"),
  metrics: jsonb("metrics").$type<ProjectMetric[]>().notNull().default([]),
  liveUrl: text("live_url"),
  year: text("year").notNull().default(""),
  challenge: text("challenge").notNull().default(""),
  solution: text("solution").notNull().default(""),
  outcome: text("outcome").notNull().default(""),
  gallery: jsonb("gallery").$type<string[]>().notNull().default([]),
  featured: boolean("featured").notNull().default(false),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type AdminUserRow = typeof adminUsers.$inferSelect;
export type PostRow = typeof posts.$inferSelect;
export type InquiryRow = typeof inquiries.$inferSelect;
export type ClientRow = typeof clients.$inferSelect;
export type ProjectRow = typeof projects.$inferSelect;
