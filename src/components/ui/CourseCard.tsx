import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Clock } from "lucide-react";

export interface CourseCardProps {
    id: string;
    title: string;
    instructor: string;
    thumbnail: string;
    rating: number;
    reviewCount: number;
    duration: string;
    level: "Beginner" | "Intermediate" | "Advanced";
    category: string;
    price?: string; // e.g., "Free" or "$49"
}

export function CourseCard({
    title,
    instructor,
    thumbnail,
    rating,
    reviewCount,
    duration,
    level,
    category,
    price,
}: CourseCardProps) {
    return (
        <Card className="flex h-full flex-col overflow-hidden transition-all hover:shadow-md cursor-pointer group">
            <div className="relative aspect-video w-full overflow-hidden bg-muted">
                <img
                    src={thumbnail}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute right-2 top-2 flex flex-col gap-2">
                    {price && (
                        <Badge className="bg-background/95 text-foreground backdrop-blur-sm hover:bg-background/90 font-semibold border-none shadow-sm">
                            {price}
                        </Badge>
                    )}
                </div>
            </div>
            <CardContent className="flex flex-1 flex-col justify-between p-4">
                <div>
                    <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span className="font-medium text-primary hover:underline">{category}</span>
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {duration}
                        </span>
                    </div>
                    <h3 className="mb-1 font-semibold leading-tight line-clamp-2">{title}</h3>
                    <p className="mb-3 text-sm text-muted-foreground">{instructor}</p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                        <span className="text-sm font-medium">{rating.toFixed(1)}</span>
                        <span className="text-xs text-muted-foreground">({reviewCount})</span>
                    </div>
                    <Badge variant="secondary" className="text-xs font-normal">
                        {level}
                    </Badge>
                </div>
            </CardContent>
        </Card>
    );
}
