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
  gpsEnabled: boolean("gps_enabled").default(false),
  vin: text("vin"),
  color: text("color"),
  displayOrder: integer("display_order").default(0), // Higher number = higher priority
  images: jsonb("images"), // Array of image URLs
  year: integer("year"),
  purchaseDate: timestamp("purchase_date"),
  purchasePrice: integer("purchase_price"),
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
  address: text("address"),
  idCardNumber: text("id_card_number"),
  driverLicense: text("driver_license"),
  blacklistStatus: boolean("blacklist_status").default(false),
  verificationStatus: text("verification_status").default("pending"), // pending, verified, rejected
  idCardUrl: text("id_card_url"),
  nationality: text("nationality"),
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

export const contracts = pgTable("contracts", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id")
    .references(() => bookings.id)
    .notNull(),
  witnessName: text("witness_name"),
  witnessContact: text("witness_contact"),
  startOdometer: integer("start_odometer"),
  startFuelLevel: text("start_fuel_level"),
  startImages: jsonb("start_images"),
  depositAmount: integer("deposit_amount"),
  deductibleAmount: integer("deductible_amount"),
  status: text("status").default("active"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const vehicleDocuments = pgTable("vehicle_documents", {
  id: serial("id").primaryKey(),
  carId: integer("car_id")
    .references(() => cars.id)
    .notNull(),
  type: text("type").notNull(), // insurance, tax, registration
  fileUrl: text("file_url").notNull(),
  expiryDate: timestamp("expiry_date"),
  policyNumber: text("policy_number"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const accidents = pgTable("accidents", {
  id: serial("id").primaryKey(),
  carId: integer("car_id")
    .references(() => cars.id)
    .notNull(),
  bookingId: integer("booking_id")
    .references(() => bookings.id),
  date: timestamp("date").defaultNow(),
  description: text("description").notNull(),
  cost: integer("cost"),
  images: jsonb("images"),
  status: text("status").default("pending"), // pending, resolved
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
  garageName: text("garage_name"),
  mileage: integer("mileage"),
});

// Relations
import { relations } from "drizzle-orm";

export const carsRelations = relations(cars, ({ many }) => ({
  bookings: many(bookings),
  maintenance: many(maintenance),
  documents: many(vehicleDocuments),
  accidents: many(accidents),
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
  contract: one(contracts, {
    fields: [bookings.id],
    references: [contracts.bookingId],
  }),
}));

export const contractsRelations = relations(contracts, ({ one }) => ({
  booking: one(bookings, {
    fields: [contracts.bookingId],
    references: [bookings.id],
  }),
}));

export const vehicleDocumentsRelations = relations(vehicleDocuments, ({ one }) => ({
  car: one(cars, {
    fields: [vehicleDocuments.carId],
    references: [cars.id],
  }),
}));

export const accidentsRelations = relations(accidents, ({ one }) => ({
  car: one(cars, {
    fields: [accidents.carId],
    references: [cars.id],
  }),
  booking: one(bookings, {
    fields: [accidents.bookingId],
    references: [bookings.id],
  }),
}));

export const maintenanceRelations = relations(maintenance, ({ one }) => ({
  car: one(cars, {
    fields: [maintenance.carId],
    references: [cars.id],
  }),
}));
