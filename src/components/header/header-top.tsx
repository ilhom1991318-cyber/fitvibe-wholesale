import Link from "next/link";
import React from "react";
import {
  FaTwitter,
  FaFacebook,
  FaPinterestP,
  FaReddit,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const HeaderTop = () => {
  return (
    <div className="bg-[#f7f8f7]">
      <div className="container h-11 flex justify-between items-center text-[#111] shadow-[inset_0px_-1px_0px_0px_rgba(255,255,255,0.16)]">
        <p className="opacity-50">
          Hi, <strong>Khabib</strong>. Welcome to FitVibe online eCommerce
          store.
        </p>

        <div className="flex items-center gap-6">
          <div className="flex items-center border-r border-[#11111180] pr-6 opacity-50">
            <span>Follow us:</span>
            <ul className="flex items-center gap-3 ml-3">
              <li>
                <Link href="https://youtube.com">
                  <FaTwitter />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com">
                  <FaFacebook />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com">
                  <FaPinterestP />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com">
                  <FaReddit />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com">
                  <FaYoutube />
                </Link>
              </li>
              <li>
                <Link href="https://youtube.com">
                  <FaInstagram />
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex items-center gap-6 text-[14px] text-[#111]">
            <select name="language" id="language">
              <option value="en">Eng</option>
              <option value="ru">Rus</option>
              <option value="uz">Uz</option>
            </select>
            <select name="currency" id="currency">
              <option value="usd">USD</option>
              <option value="rubl">Rubl</option>
              <option value="som">Som</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
