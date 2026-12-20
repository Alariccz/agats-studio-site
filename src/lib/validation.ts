import { z } from "zod";
import type { ArticleBlock } from "@/lib/content";

export const articleBlockSchema: z.ZodType<ArticleBlock> = z.discriminatedUnion(
  "type",
  [
    z.object({ type: z.literal("heading"), text: z.string().min(1) }),
    z.object({ type: z.literal("paragraph"), text: z.string().min(1) }),
    z.object({
      type: z.literal("list"),
      items: z.array(z.string().min(1)).min(1),
    }),
    z.object({ type: z.literal("quote"), text: z.string().min(1) }),
    z.object({ type: z.literal("callout"), text: z.string().min(1) }),
    z.object({
      type: z.literal("stat"),
      value: z.string().min(1),
      label: z.string().min(1),
    }),
  ]
);

export const postInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug minimal 2 karakter")
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda hubung"),
  contentType: z.enum(["article", "news"]).default("article"),
  status: z.enum(["draft", "published"]).default("draft"),
  featured: z.boolean().default(false),

  title: z.string().trim().min(3, "Judul (EN) minimal 3 karakter").max(220),
  excerpt: z.string().trim().min(10, "Ringkasan (EN) minimal 10 karakter").max(600),
  body: z.array(articleBlockSchema).min(1, "Konten (EN) minimal 1 blok"),

  titleId: z.string().trim().min(3, "Judul (ID) minimal 3 karakter").max(220),
  excerptId: z.string().trim().min(10, "Ringkasan (ID) minimal 10 karakter").max(600),
  bodyId: z.array(articleBlockSchema).min(1, "Konten (ID) minimal 1 blok"),

  type: z.string().trim().min(2).max(40).optional(),
  categories: z.array(z.string().trim().min(1)).min(1, "Pilih minimal 1 kategori"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Format tanggal harus YYYY-MM-DD"),
  readingMinutes: z.coerce.number().int().min(1).max(60).optional(),
  author: z.string().trim().min(2).max(80).default("Tim Agats"),
  palette: z
    .tuple([z.string().regex(/^#[0-9a-fA-F]{6}$/), z.string().regex(/^#[0-9a-fA-F]{6}$/)])
    .default(["#0f7a55", "#1d2b25"]),
  photo: z.string().trim().optional().nullable(),
  sources: z.array(z.string().trim().min(1)).default([]),
});

export const postUpdateSchema = postInputSchema.partial();

export const inquiryCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Your name needs at least 2 characters.")
    .max(120, "Your name can be up to 120 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Your email can be up to 160 characters."),
  phone: z.string().trim().max(40).optional().default(""),
  message: z
    .string()
    .trim()
    .min(10, "Your message needs at least 10 characters.")
    .max(5000, "Your message can be up to 5,000 characters."),
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(["new", "replied", "archived"]),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Format email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export const clientInputSchema = z.object({
  name: z.string().trim().min(1, "Nama klien wajib diisi").max(80),
  style: z
    .enum(["pill", "bubble", "arc", "box", "dot", "underline"])
    .default("pill"),
  logoUrl: z.string().trim().optional().nullable(),
  websiteUrl: z
    .string()
    .trim()
    .optional()
    .nullable()
    .refine(
      (v) => !v || /^https?:\/\//i.test(v),
      "URL website harus diawali http:// atau https://"
    ),
  industry: z.string().trim().max(80).optional().default(""),
  active: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional(),
});

export const clientUpdateSchema = clientInputSchema.partial();

export const projectMetricSchema = z.object({
  label: z.string().trim().min(1, "Label metrik wajib diisi").max(60),
  value: z.string().trim().min(1, "Nilai metrik wajib diisi").max(40),
});

export const projectInputSchema = z.object({
  name: z.string().trim().min(2, "Nama proyek/klien minimal 2 karakter").max(100),
  category: z
    .enum(["Digital Presence", "Performance & Growth", "Creative Solutions"])
    .default("Digital Presence"),
  summary: z.string().trim().min(10, "Deskripsi proyek minimal 10 karakter").max(1200),
  tags: z.array(z.string().trim().min(1)).default([]),
  palette: z
    .tuple([
      z.string().regex(/^#[0-9a-fA-F]{6}$/),
      z.string().regex(/^#[0-9a-fA-F]{6}$/),
      z.string().regex(/^#[0-9a-fA-F]{6}$/),
    ])
    .default(["#DCECE4", "#B8D9CA", "#0F7A55"]),
  photo: z.string().trim().optional().nullable(),
  accentLabel: z.string().trim().min(1).max(60).default("CASE STUDY"),
  metrics: z.array(projectMetricSchema).default([]),
  liveUrl: z
    .string()
    .trim()
    .optional()
    .nullable()
    .refine(
      (v) => !v || /^https?:\/\//i.test(v),
      "URL website asli harus diawali http:// atau https://"
    ),
  year: z.string().trim().max(20).optional().default(""),
  challenge: z.string().trim().max(3000).optional().default(""),
  solution: z.string().trim().max(3000).optional().default(""),
  outcome: z.string().trim().max(3000).optional().default(""),
  gallery: z.array(z.string().trim().min(1)).optional().default([]),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).optional(),
});

export const projectUpdateSchema = projectInputSchema.partial();

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function estimateReadingMinutes(blocks: ArticleBlock[]): number {
  const words = blocks
    .map((block) => {
      if (block.type === "list") return block.items.join(" ");
      if (block.type === "stat") return `${block.value} ${block.label}`;
      return block.text;
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}

export type PostInput = z.infer<typeof postInputSchema>;
export type PostUpdateInput = z.infer<typeof postUpdateSchema>;
export type InquiryCreateInput = z.infer<typeof inquiryCreateSchema>;
export type ClientInput = z.infer<typeof clientInputSchema>;
export type ClientUpdateInput = z.infer<typeof clientUpdateSchema>;
export type ProjectInput = z.infer<typeof projectInputSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;
