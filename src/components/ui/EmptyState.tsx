import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";

interface EmptyStateProps {
    title: string;
    description: string;
    actionText: string;
    onAction?: () => void;
    icon?: React.ReactNode;
}

export function EmptyState({ title, description, actionText, onAction, icon }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center bg-muted/10">
            {icon && <div className="mb-4 text-muted-foreground">{icon}</div>}
            <h3 className="mb-2 text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mb-6 max-w-sm text-sm text-muted-foreground">{description}</p>
            <Button onClick={onAction}>
                {actionText}
                <MoveRight className="ml-2 h-4 w-4" />
            </Button>
        </div>
    );
}
