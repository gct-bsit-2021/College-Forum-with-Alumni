"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";

import HeroImage from "@/public/home/hero-img.svg";
import { ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "../global/AuthContext";

export const HomeHero = () => {
  const router = useRouter();

  const { isAuthenticated } = useAuth();

  return (
    <section className="flex flex-col-reverse gap-8 md:grid md:grid-cols-2 md:gap-4 place-items-center items-center justify-center mx-auto px-4">
      <div className="lg:ml-12">
        <h1 className="lg:max-w-[500px] text-3xl md:text-4xl lg:text-[55px] xl:text-6xl 2xl:text-7xl md:leading-[40px] lg:leading-[1.1] xl:leading-[1.2] 2xl:leading-[1.25] font-bold">
          Connect, Collaborate, and Cultivate Your Career
        </h1>
        <p className="text-base lg:text-lg text-gray-700 my-5 w-3/4">
          Welcome to the College Alumni Platform, brought to you by The Open
          University. Connect with a vibrant community of fellow students and
          alumni, share experiences, and gain tailored guidance designed for
          your unique academic path.
          <br />
          <br />
          Navigate your career path with confidence. Access bespoke advice,
          create a professional CV with ease, and build meaningful professional
          relationships with a community that truly understands your journey.
          <br />
          Ready to shape your career?
        </p>
        <div className="flex items-center justify-center lg:justify-start mt-8">
          <Button
            size="lg"
            className="text-black bg-primaryColor hover:bg-primaryHover text-lg lg:text-xl p-[22px] lg:p-7"
            onClick={() => {
              if (isAuthenticated) {
                router.push("/dashboard");
              } else {
                router.push("/login");
              }
            }}
          >
            Get Started <ChevronRight size={24} className="ml-1.5 inline" />
          </Button>
        </div>
      </div>
      <Image src={HeroImage} alt="Hero Image" />
    </section>
  );
};
