import React from "react";
import {
  FaFacebookF,
  FaWhatsapp,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-700 text-white py-8 px-4">
      <div className="container mx-auto flex flex-row justify-between items-center gap-12 flex-wrap">
        <div className="text-left flex flex-col items-start gap-3">
          <h3 className="text-xl font-bold">Teamplate Sole Co., Ltd</h3>
          <p className="text-sm">
            IT Center, Lao Youth Union, Vientiane Prefecture, Laos
          </p>
          <p className="text-sm">&copy; 2025 All Rights Reserved.</p>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-white hover:text-gray-400 transition-colors text-lg"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-400 transition-colors text-lg"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-400 transition-colors text-lg"
            >
              <FaTiktok />
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-400 transition-colors text-lg"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-left">
          <h4 className="font-bold text-lg mb-2 cursor-pointer">
            Privacy Policy
          </h4>
          <h4 className="font-bold text-lg mb-2 cursor-pointer">
            Terms of Service
          </h4>
        </div>
      </div>
    </footer>
  );
}
