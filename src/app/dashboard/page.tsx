import { BloodDonorCard } from "@/components/dashboard/blood-donor-card";
import { ConsultationCard } from "@/components/dashboard/consultation-card";
import { EmergencyCard } from "@/components/dashboard/emergency-card";
import { MedicineCard } from "@/components/dashboard/medicine-card";
import { SymptomCheckerCard } from "@/components/dashboard/symptom-checker-card";

export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        <div className="md:col-span-2 lg:col-span-3 space-y-6">
          <SymptomCheckerCard />
        </div>
        <ConsultationCard className="md:col-span-1 lg:col-span-1" />
        <BloodDonorCard className="md:col-span-1 lg:col-span-1" />
        <EmergencyCard className="md:col-span-1 lg:col-span-1" />
        <MedicineCard className="md:col-span-2 lg:col-span-3" />
      </div>
    </div>
  );
}
