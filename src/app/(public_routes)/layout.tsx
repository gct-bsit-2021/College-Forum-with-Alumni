"use client";

import Footer from "@/components/global/Footer";
import { Navbar } from "@/components/global/navbar";
import { AlumniBanner } from "@/components/home/alumni-banner";
import { usePathname } from "next/navigation";

export default function RoutesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Navbar />
      {children}
      {pathname !== "/contact-us" && <AlumniBanner />}
      <Footer />
    </div>
  );
}
