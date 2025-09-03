import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const nameGenerationRequests = pgTable("name_generation_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  businessType: text("business_type").notNull(),
  tone: text("tone").notNull(),
  keyword: text("keyword"),
  generatedNames: jsonb("generated_names").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertNameGenerationRequestSchema = createInsertSchema(nameGenerationRequests).omit({
  id: true,
});

export const businessNameRequestSchema = z.object({
  businessType: z.string().min(1, "Business type is required"),
  tone: z.string().min(1, "Tone is required"),
  keyword: z.string().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type NameGenerationRequest = typeof nameGenerationRequests.$inferSelect;
export type InsertNameGenerationRequest = z.infer<typeof insertNameGenerationRequestSchema>;
export type BusinessNameRequest = z.infer<typeof businessNameRequestSchema>;

export interface GeneratedName {
  name: string;
  tagline: string;
}
