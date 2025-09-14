import { Siren } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type EmergencyCardProps = {
  className?: string;
};

export function EmergencyCard({ className }: EmergencyCardProps) {
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg bg-destructive text-destructive-foreground text-center flex flex-col", className)}>
      <CardHeader className="items-center">
        <div className="p-4 bg-destructive-foreground/20 rounded-full">
            <Siren className="w-12 h-12 text-destructive-foreground" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div>
          <CardTitle className="text-2xl font-bold">Emergency Mode</CardTitle>
          <CardDescription className="text-destructive-foreground/80">One-tap to connect with both doctors & donors.</CardDescription>
        </div>
        <Button variant="secondary" size="lg" className="w-full text-lg font-bold text-destructive mt-4">
          Activate
        </Button>
      </CardContent>
    </Card>
  );
}
