import { Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type MedicineCardProps = {
  className?: string;
};

export function MedicineCard({ className }: MedicineCardProps) {
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg text-center flex flex-col", className)}>
      <CardHeader className="items-center">
        <div className="p-4 bg-primary/20 rounded-full">
            <Pill className="w-12 h-12 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div>
          <CardTitle className="text-2xl font-bold">Pharmacy Availability</CardTitle>
          <CardDescription>Check stock status of medicines at local pharmacies.</CardDescription>
        </div>
        <Button className="w-full mt-4">Check Availability</Button>
      </CardContent>
    </Card>
  );
}
