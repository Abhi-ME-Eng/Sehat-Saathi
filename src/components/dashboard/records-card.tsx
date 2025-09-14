import { FileText, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type RecordsCardProps = {
  className?: string;
};

export function RecordsCard({ className }: RecordsCardProps) {
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
                <FileText className="w-6 h-6 text-primary" />
            </div>
          <CardTitle className="text-xl">Health Records</CardTitle>
        </div>
        <CardDescription>Access your digital health records anytime.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-start justify-between h-full gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground p-2 bg-background rounded-md">
            <WifiOff className="w-4 h-4" />
            <span>Offline access available</span>
          </div>
          <Button variant="outline" className="w-full mt-auto">View My Records</Button>
      </CardContent>
    </Card>
  );
}
