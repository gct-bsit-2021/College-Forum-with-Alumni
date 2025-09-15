"use client";

import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { faqData } from "@/data/faq-data";
import { useEffect, useState, useRef } from "react";

import { Minus, Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export const FAQ = () => {
  const [mounted, setMounted] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <section className="my-6 py-6 lg:py-12 flex flex-col items-start lg:grid lg:grid-cols-2 lg:place-items-center lg:items-start justify-start bg-[#fffeea]">
      <div className="text-primary p-5 m-2">
        <span className="uppercase text-sm 2xl:text-base font-extralight my-2">
          Answer to
        </span>
        <h3 className="font-semibold text-2xl md:text-3xl lg:text-4xl 2xl:text-[40px] leading-10 my-2.5">
          Frequently Asked <br /> Questions
        </h3>
        <p className="my-9 font-light text-sm md:text-base text-[#8492A7] ">
          Find out answers to common user queries.
        </p>
        <Button
          onClick={() => router.push("/contact-us")}
          size="lg"
          className="mt-12 text-lg lg:text-xl h-[55px] hover:bg-transparent hover:outline hover:text-black"
        >
          <span>Contact us</span>
          <ChevronRight className="ml-2" />
        </Button>
      </div>
      <div className="mx-4 flex flex-col gap-6 items-start justify-start lg:flex-row gap-y-6 gap-x-40 w-full">
        <div className="w-full py-4 px-2 flex flex-col gap-y-8 rounded-sm">
          {faqData.map((faq, index) => {
            return (
              <Collapsible
                key={index}
                question={faq.question}
                InnerText={faq.answer}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const Collapsible: React.FC<{ question: string; InnerText: string }> = ({
  question,
  InnerText,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const toggleCollapsible = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div
      className="w-[95%] cursor-pointer select-none bg-white p-4 shadow-lg rounded-sm"
      onClick={toggleCollapsible}
    >
      <div className="flex items-center justify-between min-w-full">
        <span className="font-light leading-6 2xl:text-lg">{question}</span>
        <Plus className={`w-8 ${isOpen && "hidden"}`} />
        <Minus className={`w-8 ${!isOpen && "hidden"}`} />
      </div>
      <div
        ref={contentRef}
        style={{
          height: isOpen ? contentRef.current?.scrollHeight : 0,
        }}
        className={`overflow-hidden transition-all duration-500`}
      >
        <div
          className="text-sm lg:text-base p-3.5 text-[#8492A7] min-h-[80px]"
          dangerouslySetInnerHTML={{ __html: InnerText }}
        />
      </div>
    </div>
  );
};
