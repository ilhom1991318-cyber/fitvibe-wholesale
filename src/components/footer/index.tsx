import Link from "next/link";
import type { FC } from "react";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { TbPhone } from "react-icons/tb";
import { MdOutlineEmail } from "react-icons/md";
import { FaFacebook } from "react-icons/fa6";
import { FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import ScrollUp from "./ScrollUp";
import api from "@/lib/api/axios";

async function getContacts() {
  const res = await api.get("/settings?include=file");

  if (res.status !== 200) {
    // This will activate the closest `error.js` Error Boundary
    throw new Error("Failed to fetch data");
  }

  return res.data;
}

const Footer: FC = async () => {
  const currentYear = new Date().getFullYear();

  const contacts = await getContacts();
  console.log("Contacts:", contacts);


  return (
    <footer className="bg-primary text-white pt-11 pb-7.5 max-[1100px]:hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row mb-12">
          {/* Logo */}
          {/* <div className="mb-8 md:mb-0">
            <Link href="/" className="inline-block">
              <Image
                src="/icons/Logo.svg"
                alt="Fitvibe Logo"
                width={146}
                height={40}
                className="block"
              />
            </Link>
          </div> */}

          {/* Contact Info */}
          <div className="mb-8 ml-[91px]">
            <div className="flex items-start mb-2.5">
              <div className="mr-5">
                <HiOutlineLocationMarker size={24} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">
                1670 17th St Brooklyn, NY 11229
              </span>
            </div>
            <div className="flex items-start mb-2.5">
              <div className="mr-5">
                <TbPhone size={22} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">99893 111 2244</span>
            </div>
            <div className="flex items-start">
              <div className="mr-5">
                <MdOutlineEmail size={22} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">info@fitvibe.uz</span>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="ml-auto grid grid-cols-2 md:grid-cols-4 gap-[59px] text-sm text-[#f4f4f4]">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="min-w-[111px] mb-6 md:mb-0">
                <h3 className="font-normal mb-[5px] text-[#f4f4f480]">
                  Navigation
                </h3>
                <ul className="space-y-3">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-gray-300 transition-colors"
                    >
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      className="hover:text-gray-300 transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      className="hover:text-gray-300 transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border border-[#ffffff33] my-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-[#ffffff80] text-sm">
              Copyright © {currentYear} FitVibe
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <FaFacebook size={16} />
            </a>
            <a
              href="#"
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Telegram</span>
              <FaTelegramPlane size={16} />
            </a>
            <a
              href="#"
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <AiFillInstagram size={16} />
            </a>
            <a
              href="#"
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">YouTube</span>
              <FaYoutube size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <ScrollUp />
    </footer>
  );
};

export default Footer;
