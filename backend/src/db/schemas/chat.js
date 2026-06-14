import {
  pgTable,
  serial,
  integer,
  text,
  timestamp,
  boolean,
  varchar,
} from "drizzle-orm/pg-core";
import { users } from "./users.js";
import { cars } from "./cars.js";

export const chatRooms = pgTable("chat_rooms", {
  id: serial("id").primaryKey(),
  buyerId: integer("buyer_id")
    .references(() => users.id)
    .notNull(),
  dealerId: integer("dealer_id")
    .references(() => users.id)
    .notNull(),
  carId: integer("car_id")
    .references(() => cars.id)
    .notNull(),
  lastMessage: text("last_message"),
  lastMessageAt: timestamp("last_message_at"),
  isActive: boolean("is_active").default(true),
  buyerUnreadCount: integer("buyer_unread_count").default(0),
  dealerUnreadCount: integer("dealer_unread_count").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const chatMessages = pgTable("chat_messages", {
  id: serial("id").primaryKey(),
  roomId: integer("room_id")
    .references(() => chatRooms.id)
    .notNull(),
  senderId: integer("sender_id")
    .references(() => users.id)
    .notNull(),
  message: text("message").notNull(),
  messageType: varchar("message_type", { length: 20 }).default("text"),
  attachmentUrl: text("attachment_url"),
  isRead: boolean("is_read").default(false),
  readAt: timestamp("read_at"),
  isDeleted: boolean("is_deleted").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
