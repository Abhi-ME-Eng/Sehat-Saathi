"use client";

import { useState } from "react";
import { Droplets, MapPin, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import DashboardLayout from "../dashboard/layout";

// Mock data - replace with Firebase data
const allDonors = [
  { name: 'Ramesh Kumar', bloodGroup: 'O+', location: 'Nabha', phone: '9876543210', lastDonated: '2024-05-10' },
  { name: 'Sunita Sharma', bloodGroup: 'A+', location: 'Patiala', phone: '9876543211', lastDonated: '2024-03-20' },
  { name: 'Amit Singh', bloodGroup: 'B-', location: 'Nabha', phone: '9876543212', lastDonated: '2024-06-01' },
  { name: 'Priya Verma', bloodGroup: 'AB+', location: 'Rajpura', phone: '9876543213', lastDonated: '2024-04-15' },
  { name: 'Vikramjeet Gill', bloodGroup: 'O+', location: 'Nabha', phone: '9876543214', lastDonated: '2024-02-28' },
  { name: 'Harpreet Kaur', bloodGroup: 'B+', location: 'Patiala', phone: '9876543215', lastDonated: '2024-05-25' },
];

export default function BloodDonorsPage() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [filteredDonors, setFilteredDonors] = useState(allDonors);

  const handleSearch = () => {
    if (!bloodGroup) {
      setFilteredDonors(allDonors);
      return;
    }
    const donors = allDonors.filter(donor => donor.bloodGroup === bloodGroup);
    setFilteredDonors(donors);
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 bg-primary/20 rounded-lg">
                <Droplets className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle className="text-2xl">Blood Donor Finder</CardTitle>
                <CardDescription>Find and connect with voluntary blood donors near you.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 border rounded-lg bg-background">
              <div className="flex-1">
                <label htmlFor="blood-group-select" className="text-sm font-medium mb-1 block">Blood Group</label>
                <Select value={bloodGroup} onValueChange={setBloodGroup}>
                  <SelectTrigger id="blood-group-select">
                    <SelectValue placeholder="Select Blood Group" />
                  </SelectTrigger>
                  <SelectContent>
                    {bloodGroups.map(group => (
                      <SelectItem key={group} value={group}>{group}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSearch} className="self-end sm:w-auto w-full">Search Donors</Button>
            </div>

            <Separator className="my-6" />

            <div>
              <h3 className="text-lg font-semibold mb-4">{bloodGroup ? `Available Donors for ${bloodGroup}` : 'Available Donors'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDonors.length > 0 ? (
                  filteredDonors.map(donor => (
                    <Card key={donor.phone} className="flex flex-col">
                      <CardHeader className="flex-row items-center gap-4">
                          <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-primary-foreground text-xl font-bold">
                          {donor.bloodGroup}
                          </div>
                          <div>
                              <p className="font-bold text-lg">{donor.name}</p>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <MapPin className="w-4 h-4" /> {donor.location}
                              </div>
                          </div>
                      </CardHeader>
                      <CardContent className="flex-grow flex flex-col justify-between">
                          <div>
                              <p className="text-sm text-muted-foreground">Last Donated: {new Date(donor.lastDonated).toLocaleDateString()}</p>
                          </div>
                          <Button variant="outline" className="w-full mt-4">
                              <Phone className="mr-2 h-4 w-4" /> Contact Donor
                          </Button>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <p className="text-muted-foreground md:col-span-2 lg:col-span-3 text-center">No donors found for the selected blood group.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
