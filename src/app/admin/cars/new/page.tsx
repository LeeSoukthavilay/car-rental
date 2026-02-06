import { CarForm } from "@/components/car-form";

export default function NewCarPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Add New Vehicle</h1>
      </div>
      <CarForm />
    </div>
  );
}
