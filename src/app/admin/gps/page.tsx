"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, MapPin, Navigation } from "lucide-react";

// Mock Data
const trackedCars = [
  { id: 1, name: "Toyota Camry", plate: "1AB-1234", status: "Moving", speed: "80 km/h", x: 40, y: 30, location: "Bang Na Expressway" },
  { id: 2, name: "Honda CR-V", plate: "2CD-5678", status: "Stopped", speed: "0 km/h", x: 60, y: 50, location: "Siam Paragon Parking" },
  { id: 3, name: "Ford Ranger", plate: "3EF-9012", status: "Idle", speed: "0 km/h", x: 20, y: 70, location: "Suvarnabhumi Airport" },
];

export default function GPSPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Fleet GPS Tracking</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map View (Mock) */}
        <div className="lg:col-span-2 bg-slate-200 rounded-xl h-[600px] relative overflow-hidden border-2 border-slate-300 shadow-inner group">
           {/* Map Grid Background */}
           <div className="absolute inset-0 opacity-20" style={{ 
               backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)',
               backgroundSize: '40px 40px'
           }}></div>
           
           <div className="absolute top-4 left-4 bg-white/80 p-2 rounded shadow backdrop-blur">
              <span className="text-xs font-semibold text-muted-foreground">LIVE MAP VIEW</span>
           </div>

           {trackedCars.map((car) => (
             <div 
                key={car.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer hover:z-10 transition-all group-hover:scale-105"
                style={{ left: `${car.x}%`, top: `${car.y}%` }}
             >
                <div className={`p-2 rounded-full shadow-lg ${car.status === "Moving" ? "bg-green-500 animate-pulse" : car.status === "Idle" ? "bg-yellow-500" : "bg-red-500"}`}>
                   <Car className="h-5 w-5 text-white" />
                </div>
                <div className="mt-2 bg-white px-3 py-1 rounded-md shadow-md text-xs font-bold whitespace-nowrap flex flex-col items-center">
                   <span>{car.name}</span>
                   <span className="font-normal text-[10px] text-muted-foreground">{car.speed}</span>
                </div>
             </div>
           ))}
        </div>

        {/* List View */}
        <div className="space-y-4">
           {trackedCars.map((car) => (
             <Card key={car.id}>
               <CardHeader className="pb-2">
                 <CardTitle className="text-base flex justify-between items-center">
                    {car.name}
                    <Badge variant={car.status === "Moving" ? "default" : "secondary"}>
                        {car.status}
                    </Badge>
                 </CardTitle>
               </CardHeader>
               <CardContent>
                  <div className="text-sm space-y-2">
                     <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        {car.location}
                     </div>
                     <div className="flex items-center gap-2 text-muted-foreground">
                        <Navigation className="h-4 w-4" />
                        {car.speed}
                     </div>
                     <div className="pt-2 text-xs font-mono bg-muted p-1 rounded">
                        Plate: {car.plate}
                     </div>
                  </div>
               </CardContent>
             </Card>
           ))}
        </div>
      </div>
    </div>
  );
}
