import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function LoginBanner({ id, className }: { id?: string | undefined, className?: string | undefined }) {
    return (
        <div id={id}
             className={cn('w-full px-9 h-12 items-center flex justify-end space-x-3 bg-emerald-600', className)}>
            <Button className="bg-emerald-400 hover:bg-emerald-500" asChild>
                <a href="/sign-up">Registrieren</a>
            </Button>
            <Button className="bg-emerald-400 hover:bg-emerald-500" asChild>
                <a href="/sign-in">Login</a>
            </Button>
        </div>
    );
}
