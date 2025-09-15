"use client";

import NetworkingImage from "@/public/home/networing-img.svg";

import CommunicationImage from "@/public/home/communication.svg";

import Image from "next/image";
import { usePathname } from "next/navigation";

export const NetworkingAndCommunication = () => {
  const pathname = usePathname();

  return (
    <section
      className={`flex w-[95%] mx-auto ${
        pathname == "/about" ? "flex-col-reverse" : "flex-col"
      }`}
    >
      <div className="flex flex-col gap-12 lg:grid lg:grid-cols-2 lg:gap-16 my-12 lg:my-20">
        <Image
          src={NetworkingImage}
          alt="Networking Image"
          className="w-[90%] mx-auto lg:w-full h-full object-cover"
        />

        <div className="mt-5 md:mt-8 flex flex-col gap-6 lg:gap-12 items-center justify-center lg:justify-start lg:w-[90%] w-[96%] mx-auto p-2">
          <h3 className="text-[26px] sm:text-3xl lg:text-[40px] lg:leading-[48px] tracking-tight font-bold">
            Exceptional networking opportunities
          </h3>
          <p className="text-sm md:text-base text-gray-600">
            Our platform is designed to foster meaningful connections,
            engagement, and mutual support within the community. You&apos;ll
            find tailored opportunities to expand your professional circle, gain
            insights from experienced alumni, and collaborate on your career
            journey.
            <br />
            <br />
            Tap into the collective wisdom of those who understand your unique
            OU path. Start building valuable relationships today.
          </p>
        </div>
      </div>
      <div className="flex flex-col-reverse gap-10 lg:grid lg:grid-cols-2 lg:gap-16 my-5 lg:my-8">
        <div className="mt-5 lg:mt-24 lg:w-[90%] w-[96%] mx-auto sm:mx-5 md:mx-12 p-2">
          <h3 className="text-[26px] sm:text-3xl lg:text-[40px] lg:leading-[48px] tracking-tight font-bold">
            Open communication is vital.
          </h3>
          <p className="text-sm md:text-base text-gray-600 mt-8 md:mt-12">
            Our platform fosters transparent dialogue and collaboration across
            students, alumni, and stakeholders through moderated forums and
            direct networking.
            <br />
            <br />
            Your privacy and security are paramount, ensured by strict data
            protection and a secure, moderated environment.
          </p>
        </div>
        <Image
          src={CommunicationImage}
          alt="Networking Image"
          className="w-[90%] mx-auto lg:w-full h-full object-cover"
        />
      </div>
    </section>
  );
};
