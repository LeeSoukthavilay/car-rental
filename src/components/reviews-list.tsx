"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Alex Johnson",
    rating: 5,
    date: "2024-01-15",
    comment: "Amazing car! Clean, fast, and very comfortable. The service was top notch.",
    avatar: "/avatars/01.png",
  },
  {
    id: 2,
    name: "Sarah Williams",
    rating: 4,
    date: "2024-02-10",
    comment: "Great experience overall. Pickup was smooth, but the car had a minor scratch.",
    avatar: "/avatars/02.png",
  },
  {
    id: 3,
    name: "Michael Brown",
    rating: 5,
    date: "2024-02-20",
    comment: "Highly recommended driving experience. Will definitely book again.",
    avatar: "/avatars/03.png",
  },
];

export function ReviewsList() {
  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold">Latest Reviews</h3>
      <div className="grid gap-6 md:grid-cols-1">
        {reviews.map((review) => (
          <Card key={review.id}>
            <CardHeader className="flex flex-row items-center gap-4 py-4">
              <Avatar>
                <AvatarImage src={review.avatar} alt={review.name} />
                <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="font-semibold text-sm">{review.name}</span>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>{review.date}</span>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-1 text-yellow-500">
                {Array.from({ length: review.rating }).map((_, i) => (
                   <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </CardHeader>
            <CardContent className="pb-4">
              <p className="text-sm text-gray-600">{review.comment}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
