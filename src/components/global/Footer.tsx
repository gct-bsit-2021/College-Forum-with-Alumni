import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Twitter } from "lucide-react";
import Logo from "@/public/logo/logo.png";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

const navigationLinks = [
  { href: "/guidelines", label: "Guidelines" },
  { href: "/about", label: "About" },
  { href: "/forums", label: "Forums" },
  { href: "/connect", label: "Alumni" },
  { href: "/contact-us", label: "Contact" },
];

const Footer = () => {
  return (
    <footer className="w-full bg-gray-900 text-gray-300 py-6 px-4 sm:px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">
        {/* Main Content Area */}
        <div className="flex flex-col gap-6">
          {/* Top Row - Logo + Text and Navigation */}
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Logo and Description */}
            <div className="flex flex-col lg:flex-row items-center gap-3 lg:gap-4">
              <Link
                href="/"
                className="transform hover:scale-105 transition-transform duration-300"
              >
                <Image
                  src={Logo}
                  alt="College Alumni platform logo"
                  className="w-[70px] h-[65px] object-contain"
                  priority
                />
              </Link>
              <p className="text-sm text-gray-400 text-center lg:text-left max-w-xs">
                Connecting students & alumni for a better future.
              </p>
            </div>

            {/* Navigation Links */}
            <nav>
              <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
                {navigationLinks.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-yellow-500 hover:text-yellow-400 transition-all 
                      duration-200 text-sm font-medium hover:underline underline-offset-4"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Social Links Section */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex gap-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-gray-400 hover:text-yellow-500 transition-all duration-300
                  transform hover:scale-110 hover:-translate-y-1"
                >
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-gray-800/50 pt-4">
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} College Alumni Platform with Alumni.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
