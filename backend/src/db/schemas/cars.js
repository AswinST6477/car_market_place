import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  decimal,
  boolean,
  jsonb,
} from "drizzle-orm/pg-core";
import { dealers } from "./dealers";

export const cars = pgTable("cars", {
  id: serial("id").primaryKey(),
  dealerId: integer("dealer_id")
    .references(() => dealers.id)
    .notNull(),

  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  make: varchar("make", { length: 50 }).notNull(),
  model: varchar("model", { length: 50 }).notNull(),
  year: integer("year").notNull(),
  variant: varchar("variant", { length: 100 }),
  fuelType: varchar("fuel_type", { length: 20 }).notNull(),
  transmission: varchar("transmission", { length: 20 }).notNull(),
  engineDisplacement: varchar("engine_displacement", { length: 20 }),
  mileage: integer("mileage").notNull(),
  kilometersDriven: integer("kilometers_driven").notNull(),

  ownership: integer("ownership").notNull(),
  registrationNumber: varchar("registration_number", { length: 20 }).unique(),
  registrationCity: varchar("registration_city", { length: 100 }),
  registrationDate: timestamp("registration_date"),
  insuranceValidTill: timestamp("insurance_valid_till"),
  warrantyRemaining: boolean("warranty_remaining").default(false),
  accidentHistory: boolean("accident_history").default(false),

  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  emiOption: boolean("emi_option").default(false),
  emiPrice: decimal("emi_price", { precision: 12, scale: 2 }),
  negotiable: boolean("negotiable").default(true),

  images: jsonb("images").default([]).notNull(),
  featuredImage: integer("featured_image_index").default(0),
  features: jsonb("features").default({}),
  status: varchar("status", { length: 20 }).default("available"),
  isFeatured: boolean("is_featured").default(false),
  isVerified: boolean("is_verified").default(false),
  viewCount: integer("view_count").default(0),

  inspectionReport: jsonb("inspection_report"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  publishedAt: timestamp("published_at"),
  soldAt: timestamp("sold_at"),
});

export const carIndexes = {
  makeModelIdx: "make_model_idx",
  priceIdx: "price_idx",
  yearIdx: "year_idx",
  dealerStatusIdx: "dealer_status_idx",
};
