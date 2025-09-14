"use client";

import { useState } from "react";
import { Stethoscope, MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DashboardLayout from "../dashboard/layout";
import { Badge } from "@/components/ui/badge";

// Mock data for doctors
const allDoctors = [
  { name: 'Dr. Anjali Sharma', specialization: 'Cardiologist', location: 'Nabha', available: true },
  { name: 'Dr. Vikram Singh', specialization: 'Dentist', location: 'Patiala', available: false },
  { name: 'Dr. Priya Verma', specialization: 'Dermatologist', location: 'Rajpura', available: true },
  { name: 'Dr. Ramesh Kumar', specialization: 'General Physician', location: 'Nabha', available: true },
  { name: 'Dr. Sunita Sharma', specialization: 'Pediatrician', location: 'Patiala', available: false },
  { name: 'Dr. Amit Singh', specialization: 'Neurologist', location: 'Nabha', available: true },
];

const specializations = [
    "All", "Cardiologist", "Dentist", "Dermatologist", "General Physician", "Pediatrician", "Neurologist"
];

export default function DoctorsPage() {
  const [specialization, setSpecialization] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState(allDoctors);

  const handleSearch = () => {
    let doctors = allDoctors;

    if (specialization !== 'All') {
      doctors = doctors.filter(doctor => doctor.specialization === specialization);
    }

    if (searchTerm) {
      doctors = doctors.filter(doctor =>
        doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doctor.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredDoctors(doctors);
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Find a Doctor</CardTitle>
                <CardDescription>Search for specialists and book appointments.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 border rounded-lg bg-background items-end">
                <div className="flex-1 w-full">
                    <label htmlFor="search-term" className="text-sm font-medium mb-1 block">Name or Location</label>
                    <Input 
                        id="search-term"
                        placeholder="e.g., Dr. Sharma or Patiala" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
              <div className="flex-1 w-full">
                <label htmlFor="specialization-select" className="text-sm font-medium mb-1 block">Specialization</label>
                <Select value={specialization} onValueChange={setSpecialization}>
                  <SelectTrigger id="specialization-select">
                    <SelectValue placeholder="Select Specialization" />
                  </SelectTrigger>
                  <SelectContent>
                    {specializations.map(spec => (
                      <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSearch} className="sm:w-auto w-full">
                <Search className="mr-2 h-4 w-4" />
                Search
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map(doctor => (
                  <Card key={doctor.name} className="flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="text-xl">{doctor.name}</CardTitle>
                                <CardDescription>{doctor.specialization}</CardDescription>
                            </div>
                            <Badge variant={doctor.available ? "default" : "secondary"} className={doctor.available ? "bg-green-500 text-white" : ""}>
                                {doctor.available ? 'Available' : 'Offline'}
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" /> {doctor.location}
                      </div>
                      <Button className="w-full mt-4">Book Appointment</Button>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <p className="text-muted-foreground md:col-span-2 lg:col-span-3 text-center">No doctors found matching your criteria.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
