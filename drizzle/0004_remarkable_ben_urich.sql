CREATE TABLE "accidents" (
	"id" serial PRIMARY KEY NOT NULL,
	"car_id" integer NOT NULL,
	"booking_id" integer,
	"date" timestamp DEFAULT now(),
	"description" text NOT NULL,
	"cost" integer,
	"images" jsonb,
	"status" text DEFAULT 'pending',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "vehicle_documents" (
	"id" serial PRIMARY KEY NOT NULL,
	"car_id" integer NOT NULL,
	"type" text NOT NULL,
	"file_url" text NOT NULL,
	"expiry_date" timestamp,
	"policy_number" text,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "vin" text;--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "color" text;--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "year" integer;--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "purchase_date" timestamp;--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "purchase_price" integer;--> statement-breakpoint
ALTER TABLE "maintenance" ADD COLUMN "garage_name" text;--> statement-breakpoint
ALTER TABLE "maintenance" ADD COLUMN "mileage" integer;--> statement-breakpoint
ALTER TABLE "accidents" ADD CONSTRAINT "accidents_car_id_cars_id_fk" FOREIGN KEY ("car_id") REFERENCES "public"."cars"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "accidents" ADD CONSTRAINT "accidents_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vehicle_documents" ADD CONSTRAINT "vehicle_documents_car_id_cars_id_fk" FOREIGN KEY ("car_id") REFERENCES "public"."cars"("id") ON DELETE no action ON UPDATE no action;