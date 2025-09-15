import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const scrollToContact = () => {
  const contactSection = document.getElementById("contact-us");
  contactSection?.scrollIntoView({ behavior: "smooth" });
};