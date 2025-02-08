import { LinkButton } from "@/components/commons/link-button";
import { cn } from "@/lib/utils";

export default function LoginBanner({ id, className }: { id?: string | undefined, className?: string | undefined }) {
    return (
        <div id={id} className={cn("w-full px-9 h-12 items-center flex justify-end space-x-3 bg-emerald-600", className)}>
            <LinkButton href="/sign-up" className="bg-emerald-400 hover:bg-emerald-500">Registrieren</LinkButton>
            <LinkButton href="/sign-in" className="bg-emerald-400 hover:bg-emerald-500">Login</LinkButton>
        </div>
    );
}