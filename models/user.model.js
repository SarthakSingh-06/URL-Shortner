import { pgTable, uuid, varchar, timestamp } from "drizzle-orm/pg-core";

export const userTable = pgTable("users", {
    id: uuid().primaryKey().defaultRandom(),
    firstName: varchar("first_name", { length: 55 }).notNull(),
    lastName: varchar("last_name", { length: 55 }),
    email: varchar({ length: 255 }).unique().notNull(),
    password: varchar().notNull(),
    salt: varchar().notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull().$onUpdate(() => new Date())
});
