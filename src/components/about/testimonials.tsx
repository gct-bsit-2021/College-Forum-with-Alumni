import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonialsData } from "@/data/testimonial-data";

import TestimonialIcon from "@/public/about/testimonial/testimonial-card-icon.svg";
import Image from "next/image";

export function TestimonialsCarousel() {
  return (
    <div className="bg-white py-4 3xl:py-6 my-12">
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-[80%] mx-auto"
      >
        <div className="my-12 mx-auto w-full p-4">
          <span className="font-avant-2 uppercase font-light text-xs lg:text-sm my-2">
            testimonial
          </span>
          <h4 className="font-semibold text-2xl lg:text-[28px] 2xl:text-[32px] 4xl:text-4xl text-primary my-2 lg:max-w-[400px]">
            See What Others Have to Say About Us
          </h4>
        </div>

        <CarouselContent className="flex gap-0">
          {testimonialsData.map((item, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/2 lg:basis-1/3 rounded-sm"
            >
              <div className="p-1 rounded-sm">
                <div>
                  <div>
                    <div className="rounded-sm transition duration-300 group hover:bg-primaryColor hover:text-white px-5 bg-[#F7F9FC] min-h-[300px] h-full p-2 flex flex-col justify-center items-start">
                      <div className="flex gap-1 my-4">
                        <Image src={TestimonialIcon} alt="Testimonial Icon" />
                        <Image src={TestimonialIcon} alt="Testimonial Icon" />
                      </div>
                      <p className="w-[96%] mx-auto text-xs md:text-sm 2xl:text-base ">
                        {item.message}
                      </p>
                    </div>
                  </div>
                  <div className="py-2 px-3.5 flex items-center justify-center gap-3 mt-3">
                    <Image
                      src={item.image}
                      alt={item.name}
                      className="grayscale-[70%] w-[72px] h-[72px] rounded-full"
                    />
                    <div>
                      <span className="text-xl xl:text-2xl font-semibold my-1 block">
                        {item.name}
                      </span>
                      <span className="font-avant-2 my-2.5 text-sm xl:text-base font-light">
                        {item.designation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="relative w-full flex justify-center items-center">
          <CarouselPrevious className="min-h-[40px] w-[50px] 3xl:min-w-[65px] sm:absolute -top-[250px] sm:-top-[440px] md:-top-[480px] lg:-top-[555px] sm:left-[86%] md:left-[92.5%] rounded-md bg-[#F7F9FC]" />
          <CarouselNext className="min-h-[40px] w-[50px] rounded-md 3xl:min-w-[65px] sm:absolute -top-[250px] sm:-top-[440px] md:-top-[480px] lg:-top-[555px] bg-primary text-white hover:bg-primary hover:text-white" />
        </div>
      </Carousel>
    </div>
  );
}
