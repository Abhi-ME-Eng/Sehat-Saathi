import { Video } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ConsultationCardProps = {
  className?: string;
};

export function ConsultationCard({ className }: ConsultationCardProps) {
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg text-center flex flex-col", className)}>
      <CardHeader className="items-center">
        <div className="p-4 bg-primary/20 rounded-full">
            <Video className="w-12 h-12 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div>
          <CardTitle className="text-2xl font-bold">Doctor Finder</CardTitle>
          <CardDescription>Find nearby doctors with real-time availability.</CardDescription>
        </div>
        <Link href="/doctors" passHref>
            <Button className="w-full mt-4">Find a Doctor</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
