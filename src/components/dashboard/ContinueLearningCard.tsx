import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { BookOpen } from "lucide-react";

// Mock data (could be passed as props later)
const MOCK_ACTIVE_COURSE = {
    id: "1",
    title: "Advanced React Patterns",
    instructor: "Dan Abramov",
    progress: 68,
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80",
};

export function ContinueLearningCard() {
    const hasCourse = true; // Toggle to true/false to see empty state

    if (!hasCourse) {
        return (
            <EmptyState
                icon={<BookOpen className="h-8 w-8" />}
                title="No active courses"
                description="You haven't started any courses yet. Explore our catalog to begin your learning journey."
                actionText="Browse Courses"
            />
        );
    }

    return (
        <Card className="overflow-hidden">
            <CardContent className="p-0">
                <div className="flex flex-col sm:flex-row">
                    <div className="h-48 sm:h-auto sm:w-1/3 relative shrink-0">
                        <img
                            src={MOCK_ACTIVE_COURSE.thumbnail}
                            alt={MOCK_ACTIVE_COURSE.title}
                            className="absolute inset-0 h-full w-full object-cover"
                        />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                            <p className="text-sm font-medium text-primary mb-2">Continue Learning</p>
                            <h3 className="font-semibold text-lg line-clamp-1">{MOCK_ACTIVE_COURSE.title}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{MOCK_ACTIVE_COURSE.instructor}</p>
                        </div>

                        <div className="mt-6 space-y-3">
                            <div className="flex justify-between text-sm font-medium">
                                <span>Progress</span>
                                <span>{MOCK_ACTIVE_COURSE.progress}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                                <div
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{ width: `${MOCK_ACTIVE_COURSE.progress}%` }}
                                />
                            </div>
                            <div className="pt-2 flex justify-end">
                                <Button>Continue</Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
