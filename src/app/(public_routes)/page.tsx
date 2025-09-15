import { FAQ } from "@/components/home/faq";
import { HomeHero } from "@/components/home/hero";
import { NetworkingAndCommunication } from "@/components/home/networking-and-communication";
import { PortfolioCards } from "@/components/home/portfolio-cards";

export default function Home() {
  return (
    <main>
      <div className="flex flex-col items-center justify-center w-full gap-24 mt-28">
        <HomeHero />
        <NetworkingAndCommunication />
        <PortfolioCards />
        <FAQ />
      </div>
    </main>
  );
}
