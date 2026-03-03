"use client";

import React from "react";
import Layout from "@/app/components/Layout/Layout";
import DoctorCard from "./DoctorCard";
import { doctorsData } from "./doctorsData";

const DoctorsPage = () => {
  return (
    <Layout>
      <section className="mt-36 px-6 md:w-[1000px] mx-auto">
        <h1 className="text-5xl font-bold text-secondaryColor mb-10">
          Our Doctors
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {doctorsData.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default DoctorsPage;