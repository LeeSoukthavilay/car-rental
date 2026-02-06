import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

export const cars = pgTable("cars", {
  id: serial("id").primaryKey(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  type: text("type").notNull(), // SUV, Sedan, etc.
  transmission: text("transmission").notNull(), // Auto, Manual
  seats: integer("seats").notNull(),
  pricePerDay: integer("price_per_day").notNull(),
  status: text("status").default("available").notNull(), // available, rented, maintenance
  plateNumber: text("plate_number").unique().notNull(),
  imageUrl: text("image_url"),
  description: text("description"),
  features: jsonb("features"), // GPS, Bluetooth, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Car = typeof cars.$inferSelect;
export type NewCar = typeof cars.$inferInsert;

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique().notNull(),
  phone: text("phone").notNull(),
  blacklistStatus: boolean("blacklist_status").default(false),
  verificationStatus: text("verification_status").default("pending"), // pending, verified, rejected
  idCardUrl: text("id_card_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  carId: integer("car_id")
    .references(() => cars.id)
    .notNull(),
  customerId: integer("customer_id")
    .references(() => customers.id)
    .notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  totalPrice: integer("total_price").notNull(),
  status: text("status").default("pending").notNull(), // pending, confirmed, completed, cancelled
  pickupLocation: text("pickup_location").notNull(),
  dropoffLocation: text("dropoff_location").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id")
    .references(() => bookings.id)
    .notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const maintenance = pgTable("maintenance", {
  id: serial("id").primaryKey(),
  carId: integer("car_id")
    .references(() => cars.id)
    .notNull(),
  type: text("type").notNull(), // oil_change, tire_change, repair, etc.
  cost: integer("cost").notNull(),
  date: timestamp("date").defaultNow(),
  description: text("description"),
});

// Relations
import { relations } from "drizzle-orm";

export const carsRelations = relations(cars, ({ many }) => ({
  bookings: many(bookings),
  maintenance: many(maintenance),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
  car: one(cars, {
    fields: [bookings.carId],
    references: [cars.id],
  }),
  customer: one(customers, {
    fields: [bookings.customerId],
    references: [customers.id],
  }),
}));
