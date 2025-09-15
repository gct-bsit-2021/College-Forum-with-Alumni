import Image from "next/image";
import { Paragraph } from "../custom/text-util-components";

import KeyConnectionImg from "@/public/home/key-connections.svg";
import NetworkingHubImg from "@/public/home/networking-hub.svg";

export const PortfolioCards = () => {
  return (
    <section className="mx-4 my-6 flex flex-col items-center justify-center gap-y-8 gap-x-0 lg:grid lg:grid-cols-2 place-items-center w-full">
      <div className="bg-[#e8e8e8] w-[95%] py-8 px-5 rounded-lg h-fit md:h-[630px] lg:h-[680px] flex flex-col lg:ml-4">
        <div className="flex-none">
          <h3 className="text-3xl md:text-4xl lg:text-5xl leading-[1] md:leading-[1.1] lg:leading-[1.2] font-bold">
            Key <br /> Connections
          </h3>
          <Paragraph
            text="Building a brighter future together"
            className="my-5 ml-1.5"
          />
        </div>
        <div className="flex-grow flex items-center justify-center">
          <Image
            src={KeyConnectionImg}
            alt="Key Connection"
            className="w-[90%] h-auto object-contain max-h-[450px]"
          />
        </div>
      </div>
      <div className="bg-[#e8e8e8] w-[95%] py-8 px-5 rounded-lg h-fit md:h-[630px] lg:h-[680px] flex flex-col lg:mr-4">
        <div className="flex-none">
          <h3 className="text-3xl md:text-4xl lg:text-5xl leading-[1] md:leading-[1.1] lg:leading-[1.2] font-bold">
            Networking <br /> hub
          </h3>
          <Paragraph
            text="Where connections flourish"
            className="my-5 ml-1.5"
          />
        </div>
        <div className="flex-grow flex items-center justify-center">
          <Image
            src={NetworkingHubImg}
            alt="Networking Hub"
            className="w-[90%] h-auto object-contain max-h-[450px]"
          />
        </div>
      </div>
    </section>
  );
};
