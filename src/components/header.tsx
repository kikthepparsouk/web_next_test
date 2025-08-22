"use client";

import { useCallback } from "react";
import Image from "next/image";
import globe from "@/../public/gggg.jpeg"; 
export default function Header() {
  const handleSmoothScroll = useCallback((targetId: string) => {
    if (targetId === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  return (
    <div className="w-full sticky top-0 z-50 bg-white shadow-md">
      <nav className="flex items-center justify-between p-6">
       <button
  onClick={() => handleSmoothScroll("/")}
  className="p-0 border-none bg-transparent active:opacity-80"
>
  <Image
    className="w-46"
    src={globe}
    alt="logo"
    priority
    width={40}
    height={30}
  />
</button>

        <div className="flex gap-6">
          <button
            onClick={() => handleSmoothScroll("#about")}
            className="hover:text-blue-600 hover:underline transition-colors duration-200 cursor-pointer"
          >
            About
          </button>

          <button
            onClick={() => handleSmoothScroll("#services")}
            className="hover:text-blue-600 hover:underline transition-colors duration-200 cursor-pointer"
          >
            Services
          </button>

          <button
            onClick={() => handleSmoothScroll("#contact")}
            className="hover:text-blue-600 hover:underline transition-colors duration-200 cursor-pointer"
          >
            Contact
          </button>
        </div>
      </nav>
    </div>
  );
}
