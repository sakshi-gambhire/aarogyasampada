import {
  IoSearchOutline,
  IoChevronDown,
  IoCallOutline,
} from "react-icons/io5";

import { FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import logo from "../assets/arogyasampada_logo.png";

const Navbar = () => {

  const packages = [
  {
    name: "AarogyaPlus",
    path: "/aarogyaplus",
  },

  {
    name: "AarogyaStar",
    path: "/aarogyastar",
  },

  {
    name: "DilSuraksha",
    path: "/dilsuraksha",
  },

  {
    name: "Garbhadharan",
    path: "/garbhadharan",
  },

  {
    name: "KishorArogya",
    path: "/kishorarogya",
  },

  {
    name: "MulShastrakriya",
    path: "/mulshastrakriya",
  },

  {
    name: "StreeArogya",
    path: "/streearogya",
  },

  {
    name: "SudhrudhSansar",
    path: "/sudhrudhsansar",
  },

  {
    name: "SugarControl",
    path: "/sugarcontrol",
  },

  {
    name: "SurakshitPrawas",
    path: "/surakshitprawas",
  },

  {
    name: "TotalBodyGold",
    path: "/totalbodygold",
  },
];

  return (
    <div className="relative z-[999] w-full bg-white shadow-sm">

      {/* TOP BAR */}
      <div className="flex items-center justify-between px-24 py-4">

        {/* LOGO */}
        <Link to="/">
          <img
            src={logo}
            alt="Aarogyasampada Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* SEARCH */}
        <div className="flex items-center w-[50%] justify-center">

          <div className="flex items-center w-full bg-lightgreen rounded-full px-5 py-3 border border-softgreen hover:border-primary transition duration-300">

            <IoSearchOutline className="text-primary text-[20px] mr-3" />

            <input
              type="text"
              placeholder="Search For Lab Tests / Packages"
              className="bg-transparent w-full outline-none text-[15px] placeholder:text-gray-500"
            />

          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-5">

          {/* CALL SUPPORT */}
          <a
            href="tel:8390203070"
            className="flex items-center gap-3 bg-lightgreen hover:bg-softgreen px-4 py-2 rounded-2xl transition-all duration-300 border border-green-100 hover:shadow-md"
          >
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm">
              <IoCallOutline className="text-primary text-[18px]" />
            </div>

            <div className="leading-tight">
              <p className="text-[12px] text-gray-500 font-medium">
                Call Support
              </p>

              <p className="text-[15px] font-bold text-primary">
                8390203070
              </p>
            </div>
          </a>

          {/* WHATSAPP */}
          <a
            href="https://wa.me/918390203070"
            target="_blank"
            rel="noreferrer"
            className="w-11 h-11 bg-green-500 rounded-full flex items-center justify-center hover:scale-110 transition duration-300 shadow-sm"
          >
            <FaWhatsapp className="text-white text-[20px]" />
          </a>

        </div>
      </div>

      {/* MENU */}
      <div className="flex items-center justify-center py-5 bg-white/90 backdrop-blur-md border-t border-green-50">

        <div className="flex items-center gap-14 text-[17px] font-semibold text-gray-700">

          {/* HOME */}
          <Link
            to="/"
            className="relative group transition duration-300 hover:text-primary hover:scale-105"
          >
            Home

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <div className="relative group">

  {/* NAV ITEM */}
 <div
className="relative flex items-center gap-1 cursor-pointer hover:text-primary transition duration-300 hover:scale-105 whitespace-nowrap"
>

  Health Check Packages

  <IoChevronDown className="text-primary text-[15px] transition-transform duration-300 group-hover:rotate-180" />

  {/* UNDERLINE */}
  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>

</div>

  {/* DROPDOWN */}
<div className="absolute left-1/2 top-full pt-2 z-[999] hidden w-[620px] -translate-x-1/2 group-hover:block hover:block">
    <div className="rounded-[30px] border border-green-100 bg-white shadow-2xl p-6">

      {/* HEADER */}
      <div className="mb-5">

        <h3 className="text-xl font-bold text-primary">
          Health Packages
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          Comprehensive preventive healthcare plans
        </p>

      </div>

      {/* PACKAGE GRID */}
      <div className="grid grid-cols-2 gap-4">

        {packages.map((item, index) => (

  <Link
    to={item.path}
    key={index}
    className="rounded-2xl bg-lightgreen border border-green-100 px-5 py-4 cursor-pointer transition-all duration-300 hover:bg-softgreen hover:-translate-y-1 hover:shadow-md block"
  >

    <div className="flex items-center justify-between">

      <p className="text-[15px] font-semibold text-gray-700 hover:text-primary transition">
        {item.name}
      </p>

    </div>

  </Link>

))}

      </div>
    </div>
  </div>
</div>

          {/* ABOUT */}
          <Link
            to="/about"
            className="relative group transition duration-300 hover:text-primary hover:scale-105"
          >
            About Us

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* CONTACT */}
          <Link
            to="/contact"
            className="relative group transition duration-300 hover:text-primary hover:scale-105"
          >
            Contact Us

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
          </Link>

          {/* REPORTS */}
          <Link
            to="/reports"
            className="relative group transition duration-300 hover:text-primary hover:scale-105"
          >
            Download Report

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary rounded-full transition-all duration-300 group-hover:w-full"></span>
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Navbar;