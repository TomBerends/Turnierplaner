import { Separator } from "@/components/ui/separator";
import { Button } from "../../components/ui/button";
import { cn } from "@/lib/utils";

export function Footer({
  id,
  className,
}: {
  id?: string | undefined;
  className?: string | undefined;
}) {
  return (
    <div id={id} className={cn("relative p-4", className)}>
      <Separator className="my-5 border-gray-500 dark:border-gray-500" />
      <div className="flex justify-center space-x-4 text-sm z-50">
        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white" asChild>
          <a href="/Impressum">Impressum</a>
        </Button>

        <Separator orientation="vertical" className="h-9 w-[1px] bg-gray-400" />

        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white" asChild>
          <a href="/Kontakt">Kontakt</a>
        </Button>

        <Separator orientation="vertical" className="h-9 w-[1px] bg-gray-400" />

        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white" asChild>
          <a href="/Das sind wir!">Das sind wir!</a>
        </Button>
      </div>
    </div>
  );
}
