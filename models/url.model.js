import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";
import { userTable } from "./user.model.js";

export const urlsTable = pgTable("urls", {
    id: uuid().primaryKey().defaultRandom(),

    shortURL: varchar("short_url", { length: 85 }).unique().notNull(),
    targetURL: varchar("target_url").notNull(),

    userId: uuid().references(() => userTable.id),

    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date())
});
