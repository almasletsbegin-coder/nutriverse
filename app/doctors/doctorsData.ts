export interface Doctor {
  id: number;
  name: string;
  qualification: string;
  specialist: string;
  experience: string;
  consultationFee: number;
  contact: string;
  location: string;
  mode: string;
  recommendedFor: string[];
  image: string;
}

export const doctorsData: Doctor[] = [
  {
    id: 1,
    name: "Dr. Syed Hamza",
    qualification: "MBBS, MD,RD,MNAMS (Member of the National Academy of Medical Sciences) in Nutrition",
    specialist: "General Physician,Registered Dietitian",
    experience: "10 years",
    consultationFee: 1000,
    contact: "+91 9876543210",
    location: "Chennai",
    mode: "Online & Offline",
    recommendedFor: ["Overall Health"],
    image: "/doctors/doctor1.jpg",
  },
  {
    id: 2,
    name: "Dr. Rahul Mehta",
    qualification: "MBBS, DGO",
    specialist: "Gynecologist",
    experience: "8 years",
    consultationFee: 700,
    contact: "+91 9876543211",
    location: "Bangalore",
    mode: "Offline",
    recommendedFor: ["Pregnancy", "PCOS"],
    image: "/doctors/doctor2.jpg",
  },
  {
    id: 3,
    name: "Dr. Priya Sharma",
    qualification: "MBBS, MS",
    specialist: "Orthopedic",
    experience: "12 years",
    consultationFee: 800,
    contact: "+91 9876543212",
    location: "Mumbai",
    mode: "Online & Offline",
    recommendedFor: ["Joint Pain", "Back Pain"],
    image: "/doctors/doctor3.jpg",
  },
  {
    id: 4,
    name: "Dr. Aman Verma",
    qualification: "MBBS, MD",
    specialist: "Dermatologist",
    experience: "7 years",
    consultationFee: 600,
    contact: "+91 9876543213",
    location: "Chennai",
    mode: "Online",
    recommendedFor: ["Skin Allergy", "Acne"],
    image: "/doctors/doctor4.jpg",
  },
  {
    id: 5,
    name: "Dr. Sneha Iyer",
    qualification: "MBBS, DM",
    specialist: "Cardiologist",
    experience: "15 years",
    consultationFee: 1000,
    contact: "+91 9876543214",
    location: "Delhi",
    mode: "Offline",
    recommendedFor: ["Heart Issues", "BP"],
    image: "/doctors/doctor5.jpg",
  },
  {
    id: 6,
    name: "Dr. Vikram Rao",
    qualification: "MBBS, MD",
    specialist: "Pediatrician",
    experience: "9 years",
    consultationFee: 500,
    contact: "+91 9876543215",
    location: "Ahmedabad",
    mode: "Online & Offline",
    recommendedFor: ["Child Care", "Vaccination"],
    image: "/doctors/doctor6.jpg",
  },
  {
    id: 7,
    name: "Dr. Neha Patel",
    qualification: "MBBS, MD",
    specialist: "Neurologist",
    experience: "14 years",
    consultationFee: 1200,
    contact: "+91 9876543216",
    location: "Hyderabad",
    mode: "Offline",
    recommendedFor: ["Migraine", "Nerve Issues"],
    image: "/doctors/doctor7.jpg",
  },
  {
    id: 8,
    name: "Dr. Mohammed Azaan",
    qualification: "MBBS, MS",
    specialist: "ENT Specialist",
    experience: "6 years",
    consultationFee: 400,
    contact: "+91 9876543217",
    location: "Kochi",
    mode: "Online",
    recommendedFor: ["Sinus", "Hearing Issues"],
    image: "/doctors/doctor8.jpg",
  },
];