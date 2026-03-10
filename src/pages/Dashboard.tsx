import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { ContinueLearningCard } from "@/components/dashboard/ContinueLearningCard";
import { QuickStatsBar } from "@/components/dashboard/QuickStatsBar";
import { InternshipWidget } from "@/components/dashboard/InternshipWidget";
import { BootcampWidget } from "@/components/dashboard/BootcampWidget";
import { AnnouncementsPanel } from "@/components/dashboard/AnnouncementsPanel";
import { RecommendedCourses } from "@/components/dashboard/RecommendedCourses";

export function Dashboard() {
    return (
        <div className="flex flex-col gap-6">
            {/* 1. Welcome Banner + Quick Tasks */}
            <WelcomeBanner />

            {/* 2. Key Actions row: Continue Learning + Stats */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <ContinueLearningCard />
                <QuickStatsBar />
            </div>

            {/* 3. Supplemental row: Internship, Bootcamp, Announcements */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                <InternshipWidget />
                <BootcampWidget />
                <AnnouncementsPanel />
            </div>

            {/* 4. Recommendations Carousel */}
            <RecommendedCourses />
        </div>
    );
}
