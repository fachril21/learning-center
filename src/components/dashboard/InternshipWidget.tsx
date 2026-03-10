import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { Briefcase } from "lucide-react";

const MOCK_INTERNSHIP = {
    id: "1",
    company: "TechNova Solutions",
    role: "Frontend Developer Intern",
    week: 3,
    totalWeeks: 8,
    status: "In Progress" // "To Do", "In Progress", "Submitted", "Graded"
};

const getStatusColor = (status: string) => {
    switch (status) {
        case "To Do": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
        case "In Progress": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
        case "Submitted": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
        case "Graded": return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
        default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
    }
};

export function InternshipWidget() {
    const hasInternship = true;

    if (!hasInternship) {
        return (
            <EmptyState
                icon={<Briefcase className="h-8 w-8" />}
                title="No Active Internship"
                description="Gain real-world experience by joining a remote internship."
                actionText="Browse Internships"
            />
        );
    }

    return (
        <Card className="h-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-semibold flex items-center justify-between">
                    My Internship
                    <Badge variant="outline" className="font-normal text-xs">
                        Week {MOCK_INTERNSHIP.week} of {MOCK_INTERNSHIP.totalWeeks}
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center gap-4 mt-2">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="font-bold text-primary">TN</span>
                    </div>
                    <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-base truncate">{MOCK_INTERNSHIP.role}</h4>
                        <p className="text-sm text-muted-foreground truncate">{MOCK_INTERNSHIP.company}</p>
                    </div>
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                        <span className="text-xs font-medium text-muted-foreground">Current Task</span>
                        <Badge className={`hover:bg-opacity-80 border-0 ${getStatusColor(MOCK_INTERNSHIP.status)}`}>
                            {MOCK_INTERNSHIP.status}
                        </Badge>
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                </div>
            </CardContent>
        </Card>
    );
}
