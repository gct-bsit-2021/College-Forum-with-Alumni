"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import Logo from "@/public/logo/logo.png";
import { routes } from "@/data/routes";
import { ChevronRight } from "lucide-react";
import { NavbarSheet } from "@/components/global/mobile/navbar-sheet";
import { Button } from "@/components/ui/button";
import { useAuth } from "./AuthContext";

export const Navbar = () => {
  const pathname = usePathname();
  const [isServicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isResourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const resourcesDropdownRef = useRef<HTMLDivElement>(null);

  const { isAuthenticated } = useAuth();

  const handleOutsideClick = (event: MouseEvent) => {
    if (
      servicesDropdownRef.current &&
      !servicesDropdownRef.current.contains(event.target as Node)
    ) {
      setServicesDropdownOpen(false);
    }
    if (
      resourcesDropdownRef.current &&
      !resourcesDropdownRef.current.contains(event.target as Node)
    ) {
      setResourcesDropdownOpen(false);
    }
  };

  useEffect(() => {
    if (isServicesDropdownOpen || isResourcesDropdownOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    } else {
      document.removeEventListener("mousedown", handleOutsideClick);
    }

    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isServicesDropdownOpen, isResourcesDropdownOpen]);

  const router = useRouter();

  return (
    <header className="w-full text-white z-50 bg-[#171717] fixed top-0">
      <nav className="w-full flex items-center justify-between gap-4 p-2 pt-4 px-8 lg:px-2.5">
        {/* Logo */}
        <Link href="/">
          <Image
            src={Logo}
            alt="College Alumni platform logo"
            className="w-[80px] h-[75px] md:ml-6 lg:ml-12"
          />
        </Link>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center justify-around p-1.5 mr-4">
          <div className="flex items-center gap-12">
            {routes.map((route, index) => (
              <Link
                href={route.url}
                key={index}
                className={`text-base md:text-lg md:leading-5 hover:text-gray-300 transition-all duration-150 ${
                  pathname === route.url ? "font-bold underline" : "font-medium"
                }`}
              >
                {route.label}
              </Link>
            ))}
          </div>

          {/* Contact Us Button */}
          <div className="md:ml-28 lg:ml-32">
            <Button
              onClick={() => {
                if (isAuthenticated) {
                  router.push("/dashboard");
                } else {
                  router.push("/login");
                }
              }}
              size="lg"
              className="bg-transparent border-white border hover:bg-white hover:text-black text-lg h-[50px] px-4 primary-btn hover:outline outline-primaryColor"
            >
              Get Started
              <ChevronRight size={24} className="ml-1.5 inline" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <NavbarSheet />
      </nav>
    </header>
  );
};
