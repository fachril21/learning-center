import { Card, CardContent } from "@/components/ui/card";
import { Zap, Award, BookOpen, UserCircle } from "lucide-react";

export function QuickStatsBar() {
    const stats = [
        {
            label: "Total XP",
            value: "2,450",
            icon: Zap,
            color: "text-amber-500",
            bgColor: "bg-amber-500/10",
        },
        {
            label: "Badges Earned",
            value: "12",
            icon: Award,
            color: "text-blue-500",
            bgColor: "bg-blue-500/10",
        },
        {
            label: "Courses Completed",
            value: "4",
            icon: BookOpen,
            color: "text-green-500",
            bgColor: "bg-green-500/10",
        },
        {
            label: "Profile Completion",
            value: "85%",
            icon: UserCircle,
            color: "text-purple-500",
            bgColor: "bg-purple-500/10",
            action: "Complete Profile",
        },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
                <Card key={i}>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className={`p-3 rounded-full flex-shrink-0 ${stat.bgColor}`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <p className="text-sm font-medium text-muted-foreground truncate">{stat.label}</p>
                            <div className="flex items-baseline gap-2">
                                <h4 className="text-2xl font-bold">{stat.value}</h4>
                            </div>
                            {stat.action && (
                                <a href="/profile" className="text-xs font-medium text-primary hover:underline mt-1">
                                    {stat.action}
                                </a>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
