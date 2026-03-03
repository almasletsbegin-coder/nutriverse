"use client";

import React, { useEffect } from "react";
import Layout from "../components/Layout/Layout";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/components/ui/use-toast";
import { useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { MdOutlineLockClock } from "react-icons/md";

const medicalFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be of atleast 2 characters.",
  }),
  email: z.string().email({ message: "Invalid Email" }),
  phoneNo: z.string().min(1, {
    message: "Phone number is required",
  }),
  age: z.string().min(1, {
    message: "Age is required",
  }),
  gender: z.string().min(1, {
    message: "Gender is required",
  }),
  height: z.string().min(1, "Height is required"),
  weight: z.string().min(1, "Weight is required"),
  bloodGroup: z
    .string()
    .regex(/^(A|B|AB|O)[\+-]$/, "Invalid blood group format"),
  allergies: z.string().optional(),
  medicalHistory: z.string().optional(),
});

const Assistance = () => {
  const { data: session } = useSession();
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedDoctor = searchParams.get("doctor");

  useEffect(() => {
    if (!session) {
      router.push("/login");
    }
  }, [session, router]);

  const { toast } = useToast();

  const form = useForm<z.infer<typeof medicalFormSchema>>({
    resolver: zodResolver(medicalFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phoneNo: "",
      age: "",
      gender: "",
      height: "",
      weight: "",
      bloodGroup: "",
      allergies: "",
      medicalHistory: "",
    },
  });

  const submitRequest = async (
    values: z.infer<typeof medicalFormSchema>
  ) => {
    const response = await fetch("/api/assistance", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        doctor: selectedDoctor,
        ...values,
      }),
    });

    if (response.ok) {
      toast({
        title: "Success",
        description: "Your appointment has been booked successfully!",
      });
      form.reset();
    } else {
      toast({
        title: "Error",
        description: "Oops! Something went wrong.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      {session?.user.subscription === "free" ? (
        <section className="h-[100vh] px-4 w-full flex flex-col gap-10 justify-center items-center">
          <div className="w-[230px] md:w-[400px]">
            <img src="/logov1.png" alt="" />
          </div>
          <h2 className="text-9xl text-primaryColor">
            <MdOutlineLockClock />
          </h2>
          <h3 className="font-bold text-5xl text-center md:text-6xl text-secondaryColor">
            Upgrade your plan
          </h3>
          <p className="text-center text-[gray]">
            To get medical assistance, upgrade to Pro or Premium plan
          </p>
        </section>
      ) : (
        <main className="mt-36 px-6 md:w-[750px] text-secondaryColor mx-auto">
          <h2 className="font-semibold text-5xl">Medical Assistance</h2>

          <section className="mt-10">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(submitRequest)}
                className="space-y-4"
              >
                <FormDescription>
                  Fill in your medical data.
                </FormDescription>

                {/* ✅ AUTO-FILLED DOCTOR */}
                {selectedDoctor && (
                  <FormItem>
                    <FormControl>
                      <Input
                        value={selectedDoctor}
                        readOnly
                        className="bg-gray-100 cursor-not-allowed"
                        placeholder="Selected Doctor"
                      />
                    </FormControl>
                  </FormItem>
                )}

                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Full Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Phone Number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Age" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Gender" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="height"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Height" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="weight"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Weight" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="bloodGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Input placeholder="Blood Group" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="allergies"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder="Allergies" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="medicalHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea placeholder="Medical History" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <button
                  type="submit"
                  className="relative inline-flex items-center px-12 py-1 overflow-hidden text-lg font-medium text-primaryColor border border-primaryColor rounded-md hover:text-white group hover:bg-primaryColor"
                >
                  <span className="relative text-md font-bold">
                    Submit
                  </span>
                </button>
              </form>
            </Form>
          </section>
        </main>
      )}
    </Layout>
  );
};

export default Assistance;