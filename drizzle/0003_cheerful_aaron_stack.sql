CREATE TABLE "contracts" (
	"id" serial PRIMARY KEY NOT NULL,
	"booking_id" integer NOT NULL,
	"witness_name" text,
	"witness_contact" text,
	"start_odometer" integer,
	"start_fuel_level" text,
	"start_images" jsonb,
	"deposit_amount" integer,
	"deductible_amount" integer,
	"status" text DEFAULT 'active',
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "cars" ADD COLUMN "gps_enabled" boolean DEFAULT false;--> statement-breakpoint
ALTER TABLE "customers" ADD COLUMN "address" text;--> statement-breakpoint
ALTER TABLE "customers" ADD COLUMN "id_card_number" text;--> statement-breakpoint
ALTER TABLE "customers" ADD COLUMN "driver_license" text;--> statement-breakpoint
ALTER TABLE "contracts" ADD CONSTRAINT "contracts_booking_id_bookings_id_fk" FOREIGN KEY ("booking_id") REFERENCES "public"."bookings"("id") ON DELETE no action ON UPDATE no action;