import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";

export function WelcomeBanner() {
    const studentName = "Fachril";
    const streakCount = 5;
    const tasksDue = 2;

    const currentDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-background p-8 border">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-4">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">{currentDate}</p>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Good morning, {studentName} 👋
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 rounded-full bg-orange-500/10 px-3 py-1 text-sm font-medium text-orange-600 dark:text-orange-400">
                            🔥 {streakCount} day streak
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">
                            You have {tasksDue} tasks due today
                        </div>
                    </div>
                </div>

                <div className="flex-none">
                    <Button size="lg" className="rounded-full shadow-lg">
                        <Play className="mr-2 h-4 w-4" />
                        Resume Learning
                    </Button>
                </div>
            </div>

            {/* Decorative background element */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        </div>
    );
}
