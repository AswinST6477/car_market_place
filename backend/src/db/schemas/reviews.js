import {
  pgTable,
  serial,
  integer,
  text,
  timestamp,
  decimal,
  boolean,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "./users.js";
import { dealers } from "./dealers.js";
import { cars } from "./cars.js";

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  userId: integer("user_id")
    .references(() => users.id)
    .notNull(),
  dealerId: integer("dealer_id")
    .references(() => dealers.id)
    .notNull(),
  carId: integer("car_id").references(() => cars.id),
  rating: decimal("rating", { precision: 2, scale: 1 }).notNull(),
  title: varchar("title", { length: 200 }),
  comment: text("comment").notNull(),
  likes: integer("likes").default(0),
  isHidden: boolean("is_hidden").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
