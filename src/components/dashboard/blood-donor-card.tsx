import { Droplets } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type BloodDonorCardProps = {
  className?: string;
};

export function BloodDonorCard({ className }: BloodDonorCardProps) {
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg text-center flex flex-col", className)}>
      <CardHeader className="items-center">
        <div className="p-4 bg-primary/20 rounded-full">
            <Droplets className="w-12 h-12 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div>
          <CardTitle className="text-2xl font-bold">Blood Donor Finder</CardTitle>
          <CardDescription>Search for blood donors by group & send alerts.</CardDescription>
        </div>
        <Link href="/blood-donors" passHref>
          <Button className="w-full mt-4">Find a Donor</Button>
        </Link>
      </CardContent>
    </Card>
  );
}
