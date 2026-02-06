CREATE TABLE "cars" (
	"id" serial PRIMARY KEY NOT NULL,
	"make" text NOT NULL,
	"model" text NOT NULL,
	"type" text NOT NULL,
	"transmission" text NOT NULL,
	"seats" integer NOT NULL,
	"price_per_day" integer NOT NULL,
	"status" text DEFAULT 'available' NOT NULL,
	"plate_number" text NOT NULL,
	"image_url" text,
	"description" text,
	"features" jsonb,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now(),
	CONSTRAINT "cars_plate_number_unique" UNIQUE("plate_number")
);
