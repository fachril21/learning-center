import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

const INITIAL_ANNOUNCEMENTS = [
    {
        id: "1",
        title: "Platform Maintenance Scheduled",
        description: "The platform will be undergoing maintenance on Saturday from 2 AM to 4 AM UTC.",
        date: "2 hours ago",
        unread: true,
    },
    {
        id: "2",
        title: "New AI Curriculum Released",
        description: "Checkout the new advanced courses in the AI/ML learning track available now.",
        date: "1 day ago",
        unread: true,
    },
    {
        id: "3",
        title: "Weekly Code Challenge",
        description: "Participate in this week's code challenge to win up to 500 bonus XP points.",
        date: "3 days ago",
        unread: false,
    }
];

export function AnnouncementsPanel() {
    const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);

    const dismissAnnouncement = (id: string) => {
        setAnnouncements((prev) => prev.filter(a => a.id !== id));
    };

    if (announcements.length === 0) {
        return null;
    }

    return (
        <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">Announcements</CardTitle>
                <Button variant="link" className="text-sm px-0 text-muted-foreground h-auto">See All</Button>
            </CardHeader>
            <CardContent className="space-y-0 p-0">
                <div className="divide-y">
                    {announcements.map((announcement) => (
                        <div key={announcement.id} className={`group relative p-4 pl-6 ${announcement.unread ? 'bg-muted/10' : ''}`}>
                            {/* Left accent border for unread */}
                            {announcement.unread && (
                                <div className="absolute left-0 top-0 h-full w-1 bg-primary rounded-r-full" />
                            )}

                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <h4 className="font-semibold text-sm truncate">{announcement.title}</h4>
                                        {announcement.unread && (
                                            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                                        )}
                                    </div>
                                    <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                                        {announcement.description}
                                    </p>
                                    <span className="text-xs text-muted-foreground/80">{announcement.date}</span>
                                </div>

                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="shrink-0 h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => dismissAnnouncement(announcement.id)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
