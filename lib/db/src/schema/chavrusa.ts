import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const chavrusaTable = pgTable("chavrusa_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  location: text("location").notNull().default(""),
  tradition: text("tradition").notNull().default(""),
  topics: text("topics").array().notNull().default([]),
  availability: text("availability").notNull(),
  type: text("type").notNull().default("regular"),
  unit: text("unit"),
  message: text("message"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertChavrusaSchema = createInsertSchema(chavrusaTable).omit({
  id: true,
  createdAt: true,
});

export type InsertChavrusa = z.infer<typeof insertChavrusaSchema>;
export type Chavrusa = typeof chavrusaTable.$inferSelect;
