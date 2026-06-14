import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  boolean,
  decimal,
} from "drizzle-orm/pg-core";
import { users } from "./users.js";

export const dealers = pgTable("dealers", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull()
    .unique(),
  businessName: varchar("business_name", { length: 200 }).notNull(),

  address: text("address"),
  city: varchar("city", { length: 100 }),
  state: varchar("state", { length: 100 }),
  pincode: varchar("pincode", { length: 10 }),

  rating: decimal("rating", { precision: 3, scale: 2 }).default("0"),
  totalReviews: integer("total_reviews").default(0),
  isApproved: boolean("is_approved").default(false),
  verificationStatus: varchar("verification_status", { length: 20 }).default(
    "pending"
  ), // pending, approved, rejected
  website: varchar("website", { length: 255 }),
  establishedYear: integer("established_year"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
