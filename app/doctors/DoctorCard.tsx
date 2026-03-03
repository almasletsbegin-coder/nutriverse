"use client";

import React from "react";
import { Doctor } from "./doctorsData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface Props {
  doctor: Doctor;
}

const DoctorCard: React.FC<Props> = ({ doctor }) => {
  const router = useRouter();

  return (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition">
      
      {/* ✅ IMAGE FIX */}
      <div className="w-full bg-gray-100 flex justify-center items-center p-4">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-auto max-h-[350px] object-contain rounded-md"
        />
      </div>

      <CardContent className="p-6 space-y-2">
        <h2 className="text-xl font-bold text-secondaryColor">
          {doctor.name}
        </h2>

        <p><b>Qualification:</b> {doctor.qualification}</p>
        <p><b>Specialist:</b> {doctor.specialist}</p>
        <p><b>Experience:</b> {doctor.experience}</p>
        <p><b>Consultation Fee:</b> ₹{doctor.consultationFee}</p>
        <p><b>Contact:</b> {doctor.contact}</p>
        <p><b>Location:</b> {doctor.location}</p>
        <p><b>Mode:</b> {doctor.mode}</p>

        <p className="text-sm text-gray-600">
          <b>Recommended For:</b> {doctor.recommendedFor.join(", ")}
        </p>

        <Button
          className="mt-4 bg-primaryColor text-white w-full"
          onClick={() =>
            router.push(
              `/assistance?doctor=${encodeURIComponent(doctor.name)}`
            )
          }
        >
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;