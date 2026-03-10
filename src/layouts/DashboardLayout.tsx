import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/navigation/Sidebar";
import { TopNavBar } from "@/components/navigation/TopNavBar";

export function DashboardLayout() {
    return (
        <div className="flex h-screen w-full bg-background overflow-hidden text-foreground">
            <Sidebar />
            <div className="flex flex-1 flex-col overflow-hidden">
                <TopNavBar />
                <main className="flex-1 overflow-y-auto bg-muted/20">
                    <div className="mx-auto max-w-7xl p-6">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
