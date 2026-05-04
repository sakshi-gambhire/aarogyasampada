import {
  IoLocationOutline,
  IoSearchOutline,
  IoChevronDown,
  IoCallOutline,
  IoPerson,
} from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";

import { Link } from "react-router-dom";
const Navbar = () => {

  return (
    <div className="w-full bg-white">

      {/* TOP BAR */}
      <div className="flex items-center justify-between px-24 py-3">
        
        {/* LOGO */}
        <h1
          className="text-[24px] font-bold text-primary drop-shadow-sm tracking-wide"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Aarogyasampada
        </h1>

        {/* CENTER */}
        <div className="flex items-center gap-8 w-[55%] justify-center">

          {/* LOCATION */}
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-lightgreen rounded-full flex items-center justify-center">
              <IoLocationOutline className="text-primary text-[16px]" />
            </div>

            <span className="text-[15px] font-medium text-gray-600">Nashik</span>
            <IoChevronDown className="text-primary text-[13px]" />
          </div>

          {/* SEARCH */}
          <div className="flex items-center w-full bg-lightgreen rounded-full px-5 py-2.5 border border-softgreen">
            <IoSearchOutline className="text-primary text-[18px] mr-3" />
            <input
              type="text"
              placeholder="Search For Lab Tests/Packages"
              className="bg-transparent w-full outline-none text-[15px]"
            />
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">

          {/* PHONE */}
          <div className="w-9 h-9 bg-lightgreen rounded-full flex items-center justify-center">
            <IoCallOutline className="text-primary text-[16px]" />
          </div>

          {/* WHATSAPP */}
          <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center">
            <FaWhatsapp className="text-white text-[16px]" />
          </div>

          {/* HOME COLLECTION */}
          <div className="w-9 h-9 bg-lightgreen rounded-full flex items-center justify-center">
            <img src="/icons/homecollection.png" className="w-6 h-6" />
          </div>

          {/* TEXT */}
          <div className="leading-tight text-left">
            <p className="text-[12px] text-gray-500">Home Collection</p>
            <p className="text-[16px] font-bold text-primary">
              8929307397
            </p>
          </div>

        </div>
      </div>

     {/* MENU */}
<div className="flex items-center justify-between px-24 py-4 text-[16px] font-semibold text-gray-700">

  {/* LEFT EMPTY (for balance) */}
  <div className="w-[120px]"></div>

  {/* CENTER MENU */}
  <div className="flex items-center justify-center gap-12 text-center">

    <Link to="/" className="cursor-pointer hover:text-primary transition whitespace-nowrap">
  Home
</Link>

    <Link to="/packages" className="flex items-center gap-1 cursor-pointer whitespace-nowrap">
  Health Check Packages 
  <IoChevronDown className="text-primary text-[14px]" />
</Link>
     

    <Link to="/about" className="cursor-pointer hover:text-primary transition whitespace-nowrap">
  About Us
</Link>

    <Link to="/contact" className="cursor-pointer hover:text-primary transition whitespace-nowrap">
  Contact Us
</Link>

    <Link to="/reports" className="cursor-pointer hover:text-primary transition whitespace-nowrap">
  Download Report
</Link>

  </div>

  {/* RIGHT PROFILE ICON */}
 {/* RIGHT PROFILE ICON */}
<div>
  <Link to="/signup">
    <div className="flex items-center justify-center w-11 h-11 rounded-full bg-lightgreen cursor-pointer hover:bg-softgreen transition">
      <IoPerson className="text-primary text-[20px]" />
    </div>
  </Link>
</div>

</div>

      {/* MODAL */}
      

    </div>
  );
};

export default Navbar;