import {pgTable,uuid,varchar,timestamp,pgEnum,boolean} from "drizzle-orm/pg-core";
export const userRole=pgEnum("user_role",["ADMIN","MEMBER"]);
export const users=pgTable("users",{
 id:uuid("id").defaultRandom().primaryKey(),
 name:varchar("name",{length:120}).notNull(),
 email:varchar("email",{length:320}).notNull().unique(),
 passwordHash:varchar("password_hash",{length:255}).notNull(),
 role:userRole("role").default("MEMBER").notNull(),
 isActive:boolean("is_active").default(true).notNull(),
 createdAt:timestamp("created_at",{withTimezone:true}).defaultNow().notNull(),
 updatedAt:timestamp("updated_at",{withTimezone:true}).defaultNow().notNull()
});
export type User=typeof users.$inferSelect;
