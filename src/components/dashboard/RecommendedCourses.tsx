import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { CourseCard } from "@/components/ui/CourseCard";
import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_RECOMMENDED_COURSES = [
    {
        id: "1",
        title: "Mastering React 19 & Next.js 15",
        instructor: "Sarah Drasner",
        thumbnail: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=800&q=80",
        rating: 4.9,
        reviewCount: 1240,
        duration: "12h 30m",
        level: "Intermediate" as const,
        category: "Web Development",
        price: "Free",
    },
    {
        id: "2",
        title: "UI/UX Design Systems in Figma",
        instructor: "Gary Simon",
        thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
        rating: 4.8,
        reviewCount: 342,
        duration: "8h 15m",
        level: "Beginner" as const,
        category: "Design",
    },
    {
        id: "3",
        title: "Advanced TailwindCSS Techniques",
        instructor: "Adam Wathan",
        thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=800&q=80",
        rating: 5.0,
        reviewCount: 890,
        duration: "5h 45m",
        level: "Advanced" as const,
        category: "Styling",
        price: "$29",
    },
    {
        id: "4",
        title: "Fullstack Auth with Clerk & Remix",
        instructor: "Net Ninja",
        thumbnail: "https://images.unsplash.com/photo-1526040652367-bc00b284e840?w=800&q=80",
        rating: 4.7,
        reviewCount: 215,
        duration: "6h 20m",
        level: "Intermediate" as const,
        category: "Security",
    }
];

export function RecommendedCourses() {
    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold tracking-tight">Recommended for You</h2>
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                    View all recommendations
                    <MoveRight className="ml-2 h-4 w-4" />
                </Button>
            </div>

            <ScrollArea className="w-full whitespace-nowrap pb-4">
                <div className="flex w-max space-x-4">
                    {MOCK_RECOMMENDED_COURSES.map((course) => (
                        <div key={course.id} className="w-[280px] sm:w-[320px] shrink-0">
                            <CourseCard {...course} />
                        </div>
                    ))}
                </div>
                <ScrollBar orientation="horizontal" className="h-2.5" />
            </ScrollArea>
        </div>
    );
}
