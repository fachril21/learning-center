import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { LayoutDashboard, BookOpen, Briefcase, Calendar, User } from "lucide-react";

export function Sidebar() {
    const location = useLocation();

    const navItems = [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { name: "Courses", href: "/courses", icon: BookOpen },
        { name: "Internship", href: "/internship", icon: Briefcase },
        { name: "Bootcamp", href: "/bootcamp", icon: Calendar },
        { name: "Profile", href: "/profile", icon: User },
    ];

    return (
        <aside className="hidden lg:flex w-64 flex-col gap-4 border-r bg-background h-full overflow-y-auto">
            <div className="flex h-16 items-center border-b px-6">
                <Link to="/dashboard" className="flex items-center gap-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold">
                        <span className="text-primary">Learning</span> Center
                    </span>
                </Link>
            </div>
            <nav className="flex-1 space-y-2 px-4 py-4">
                {navItems.map((item) => {
                    const isActive = location.pathname.startsWith(item.href);
                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-all",
                                isActive
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "")} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
