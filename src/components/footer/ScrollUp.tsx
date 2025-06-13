"use client";
import React from "react";
import { IoIosArrowUp } from "react-icons/io";

const ScrollUp = () => {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 bg-primary border border-gray-700 rounded-full p-3 shadow-lg hover:bg-gray-900 transition-colors"
      aria-label="Scroll to top"
    >
      <IoIosArrowUp />
    </button>
  );
};

export default ScrollUp;
