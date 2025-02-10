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
    <div id={id} className={cn("relative p-4", className)} style={{ overflow: "visible" }}>
      <Separator className="my-5 border-gray-500 dark:border-gray-500 pointer-events-none" />
      
      <div className="flex justify-center items-center space-x-4 text-sm z-50 relative">
        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white z-50" asChild>
          <a href="/Impressum">Impressum</a>
        </Button>

        <div className="h-9 w-[2px] bg-gray-300"></div>

        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white z-50" asChild>
          <a href="/Kontakt">Kontakt</a>
        </Button>

        <div className="h-9 w-[2px] bg-gray-300"></div>

        <Button className="bg-emerald-400 hover:bg-emerald-500 text-white z-50" asChild>
          <a href="/Das sind wir!">Das sind wir!</a>
        </Button>
      </div>
    </div>
  );
}
