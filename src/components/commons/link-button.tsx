import { ReactNode } from "react";
import { cn } from "@/lib/utils";
 
export function LinkButton({ children, href, className }: { children?: ReactNode | undefined, href?: string | undefined, className?: string | undefined }) {
    return (
<a
            className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", "bg-primary text-primary-foreground shadow hover:bg-primary/90", "h-9 px-4 py-2", className, )}
            href={href}>
            {children}
</a>
    );
}