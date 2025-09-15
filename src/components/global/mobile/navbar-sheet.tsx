import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { routes } from "@/data/routes";
import { MenuIcon, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useAuth } from "../AuthContext";

export function NavbarSheet() {
  const pathname = usePathname();

  const router = useRouter();

  const { isAuthenticated } = useAuth();

  return (
    <Sheet>
      <SheetTrigger asChild className="lg:hidden cursor-pointer">
        <MenuIcon />
      </SheetTrigger>
      <SheetContent className="bg-primary text-white">
        <SheetTitle></SheetTitle>
        <div className="flex flex-col items-center justify-around h-full p-1.5">
          <div className="flex flex-col items-center gap-6">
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
          <div>
            <Button
              onClick={() => {
                if (isAuthenticated) {
                  router.push("/dashboard");
                } else {
                  router.push("/login");
                }
              }}
              className="primary-btn hover:bg-transparent hover:outline hover:text-white outline-primaryColor"
            >
              Get Started
              <ChevronRight size={24} className="ml-1.5 inline" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
