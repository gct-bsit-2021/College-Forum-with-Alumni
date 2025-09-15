import React from "react";
import Image from "next/image";
import joinNetworkImg from "@/public/home/join-network.svg";
import Link from "next/link";

export const AlumniBanner: React.FC = () => {
  return (
    <div className="w-full my-12 md:w-[90%] mx-auto bg-primaryColor rounded-3xl overflow-hidden p-5 md:p-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-1/3 flex justify-center md:justify-start">
          <div className="relative w-48 h-48 md:w-64 md:h-64">
            <Image
              src={joinNetworkImg}
              alt="Alumni collaboration illustration"
              // layout="fill"
              // objectFit="contain"
              className="object-contain"
            />
          </div>
        </div>

        <div className="w-full md:w-2/3 lg:text-center md:text-left">
          <h1 className="text-3xl font-semibold md:text-5xl md:font-bold mb-2.5 md:mb-4">
            Join our alumni network for collaboration and growth!
          </h1>
          <p className="text-lg md:text-xl text-gray-800 mb-4 md:mb-8">
            Join our vibrant alumni team dedicated to fostering connections and
            growth.
          </p>
          <div className="flex items-center justify-center ">
            <Link
              href="/contact-us"
              className="bg-white text-gray-800 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-100 transition-colors duration-300"
            >
              Get in touch with us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
