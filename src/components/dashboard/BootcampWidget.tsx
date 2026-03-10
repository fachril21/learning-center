import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Calendar, Clock, CalendarPlus } from "lucide-react";

const MOCK_SESSION = {
    id: "1",
    bootcampName: "Fullstack Web Development",
    topic: "React State Management & Context API",
    date: "Today, 19:00 WIB",
    isLive: true,
    countdown: "Starts in 2 hours",
};

export function BootcampWidget() {
    const hasSession = true;

    if (!hasSession) {
        return (
            <EmptyState
                icon={<Calendar className="h-8 w-8" />}
                title="No Upcoming Sessions"
                description="You don't have any scheduled bootcamp sessions. Enroll in a bootcamp to join live sessions."
                actionText="Explore Bootcamps"
            />
        );
    }

    return (
        <Card className="h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold flex items-center justify-between">
                    Next Bootcamp Session
                    {MOCK_SESSION.isLive && (
                        <div className="flex items-center gap-2 rounded-full border border-red-200 bg-red-50/50 px-2.5 py-0.5 text-xs font-semibold text-red-600 dark:border-red-900/50 dark:bg-red-900/20 dark:text-red-400">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            LIVE
                        </div>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                    {MOCK_SESSION.bootcampName}
                </p>
                <h4 className="font-semibold text-base mb-4 line-clamp-2">
                    {MOCK_SESSION.topic}
                </h4>

                <div className="space-y-2 mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{MOCK_SESSION.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{MOCK_SESSION.countdown}</span>
                    </div>
                </div>

                {MOCK_SESSION.isLive ? (
                    <Button className="w-full bg-red-600 hover:bg-red-700 text-white">Join Now</Button>
                ) : (
                    <Button variant="outline" className="w-full">
                        <CalendarPlus className="mr-2 h-4 w-4" />
                        Add to Calendar
                    </Button>
                )}
            </CardContent>
        </Card>
    );
}
