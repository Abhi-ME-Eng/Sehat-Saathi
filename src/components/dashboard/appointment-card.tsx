import { CalendarDays, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type AppointmentCardProps = {
  className?: string;
};

export function AppointmentCard({ className }: AppointmentCardProps) {
  const appointments = [
    { time: '10:00 AM', doctor: 'Dr. Anjali Sharma', type: 'General Check-up' },
    { time: '02:30 PM', doctor: 'Dr. Vikram Singh', type: 'Dental Follow-up' },
  ];
  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg", className)}>
      <CardHeader>
        <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-lg">
                <CalendarDays className="w-6 h-6 text-primary" />
            </div>
          <CardTitle className="text-xl">Appointments</CardTitle>
        </div>
        <CardDescription>Manage your upcoming doctor visits.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-4">
        <div>
          <h4 className="font-semibold mb-2 text-sm">Today's Schedule</h4>
          {appointments.length > 0 ? (
            <ul className="space-y-2">
              {appointments.map((appt, index) => (
                <li key={index} className="flex justify-between items-center text-sm p-2 bg-background rounded-md">
                  <div>
                    <p className="font-medium">{appt.time} - {appt.doctor}</p>
                    <p className="text-muted-foreground">{appt.type}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">No appointments scheduled for today.</p>
          )}
        </div>
        <Button className="w-full mt-4">
          <Plus className="mr-2 h-4 w-4" /> Book New Appointment
        </Button>
      </CardContent>
    </Card>
  );
}
