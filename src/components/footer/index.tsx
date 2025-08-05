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


  return (
    <footer className="bg-primary text-white pt-11 pb-7.5 max-[1100px]:hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row mb-12">

          {/* Contact Info */}
          <div className="mb-8 flex-1">
            <div className="flex items-start mb-2.5">
              <div className="mr-5">
                <HiOutlineLocationMarker size={24} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">
                Ул. Кары-Ниязи 11
              </span>
            </div>
            <a href={"tel:+998900520000"} className="flex items-start mb-2.5">
              <div className="mr-5">
                <TbPhone size={22} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">998 90 052 00 00</span>
            </a>
            <a href={"mailto:fitvibeuz@yahoo.com"} className="flex items-start">
              <div className="mr-5">
                <MdOutlineEmail size={22} color="#f4f4f480" />
              </div>
              <span className="text-[#f4f4f480] text-sm">fitvibeuz@yahoo.com</span>
            </a>
          </div>

          {/* Navigation Columns */}
          <div className="text-sm text-[#f4f4f4]">
            <div className="min-w-[111px] mb-6 md:mb-0">
              <h3 className="font-normal mb-[5px] text-[#f4f4f480]">
                Меню
              </h3>
              <ul className="space-y-3">
                <li>
                  <Link
                      href="/"
                      className="hover:text-gray-300 transition-colors"
                  >
                    Главная
                  </Link>
                </li>
                <li>
                  <Link
                      href="/pages/about-pages"
                      className="hover:text-gray-300 transition-colors"
                  >
                    О нас
                  </Link>
                </li>
                <li>
                  <Link
                      href="/pages/contact-pages"
                      className="hover:text-gray-300 transition-colors"
                  >
                    Контакты
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border border-[#ffffff33] my-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-[#ffffff80] text-sm">
              Авторское право © {currentYear} FitVibe. Все права защищены.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-6">
            <a
              href="https://www.facebook.com/share/1A9xz3FeZn/?mibextid=wwXIfr"
              target={"_blank"}
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <FaFacebook size={16} />
            </a>
            <a
              href="https://t.me/fitvibeuzzz"
              target={"_blank"}
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Telegram</span>
              <FaTelegramPlane size={16} />
            </a>
            <a
              href="https://www.instagram.com/fitvibe.uz?igsh=azI0amM2a2Jtajl2"
              target={"_blank"}
              className="text-[#ffffff80] hover:text-white transition-colors"
            >
              <span className="sr-only">Instagram</span>
              <AiFillInstagram size={16} />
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
