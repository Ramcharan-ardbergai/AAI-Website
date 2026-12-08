import { cn } from "@/lib/utils";

export function Container({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("site-container mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}
