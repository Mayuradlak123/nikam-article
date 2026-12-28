import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long"),
  designation: z.string().trim().max(80).optional(),
});

export const articleSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(180),
  slug: z.string().trim().max(120).optional(),
  excerpt: z.string().trim().min(20, "Excerpt should be at least 20 characters").max(420),
  content: z.string().trim().min(50, "Article content must be at least 50 characters"),
  coverImage: z
    .string()
    .trim()
    .refine(
      (val) => !val || val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"),
      "Cover image must be a relative path or valid URL"
    )
    .optional()
    .nullable(),
  categoryId: z.string().min(1, "Select a category"),
  tags: z.array(z.string().trim().min(1).max(40)).max(8).optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]).default("DRAFT"),
  featured: z.boolean().default(false),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2, "Category name is required").max(60),
  slug: z.string().trim().max(80).optional(),
  description: z.string().trim().max(240).optional().nullable(),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "Accent color must be a valid hex code")
    .default("#0f4c45"),
  displayOrder: z.coerce.number().int().min(0).max(999).default(0),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  name: z.string().trim().max(80).optional(),
});

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").toLowerCase(),
  subject: z.string().trim().min(4, "Subject is required").max(140),
  message: z.string().trim().min(15, "Please share a few more details").max(2500),
});
