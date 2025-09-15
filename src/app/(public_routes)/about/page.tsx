import { TestimonialsCarousel } from "@/components/about/testimonials";
import { NetworkingAndCommunication } from "@/components/home/networking-and-communication";
import { Separator } from "@/components/ui/separator";
import React from "react";

const About = () => {
  return (
    <main className="">
      <h1 className="text-3xl md:text-4xl lg:text-5xl 2xl:text-6xl mt-36 mb-6 text-start mx-4 md:mx-5 lg:mx-7 font-semibold">
        About Us
      </h1>
      <Separator className="w-[98%] mx-auto bg-gray-300" />
      <NetworkingAndCommunication />
      <TestimonialsCarousel />
    </main>
  );
};

export default About;
