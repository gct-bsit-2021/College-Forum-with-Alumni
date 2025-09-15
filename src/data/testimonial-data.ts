import { StaticImageData } from "next/image";

import Tony from "@/public/about/testimonial/tony.jpg";
import Aleks from "@/public/about/testimonial/umer.jpg";
import Ayesha from "@/public/about/testimonial/ayesha.jpg";
import Naz from "@/public/about/testimonial/kiran.jpg";

interface TestimonialsDataType {
  name: string;
  designation: string;
  message: string;
  image: StaticImageData;
}
export const testimonialsData: TestimonialsDataType[] = [
  {
    name: "Tony Fred",
    designation: "Alumni Association President",
    image: Tony,
    message:
      "As a proud graduate from the class of 2010, I've witnessed how our alumni network has grown stronger each year. Through our platform, we've successfully connected thousands of graduates, creating meaningful professional opportunities.",
  },
  {
    name: "Aleks",
    designation: "Career Development Coordinator",
    image: Aleks,
    message:
      "Being part of this alumni community has been incredible. I've helped establish mentorship programs that have benefited both recent graduates and experienced professionals, creating a bridge between academic and professional life.",
  },
  {
    name: "Naz",
    designation: "Alumni Events Director",
    image: Naz,
    message:
      "Our alumni events bring together diverse graduates from different years and fields. It's amazing to see how these connections have led to countless collaborations and opportunities for our community members.",
  },
  {
    name: "Ashi",
    designation: "Alumni Relations Manager",
    image: Ayesha,
    message:
      "The alumni network has been a cornerstone of my professional journey. The relationships and opportunities I've gained through this community are invaluable.",
  },
];
