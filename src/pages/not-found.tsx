import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="site-grid flex min-h-screen w-full items-center justify-center bg-background px-5 text-foreground">
      <Card className="w-full max-w-md rounded-none border-white/10 bg-card shadow-2xl">
        <CardContent className="p-8">
          <div className="mb-5 flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center border border-primary/50 bg-primary/10 text-primary">
              <AlertCircle className="h-6 w-6" aria-hidden="true" />
            </span>
            <h1 className="font-serif text-3xl font-semibold">404 Page Not Found</h1>
          </div>

          <p className="border-t border-white/10 pt-5 text-base leading-7 text-muted-foreground">
            Did you forget to add the page to the router?
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
