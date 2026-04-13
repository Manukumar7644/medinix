import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
        {/* Left-Section */}
        <div>
          <img className="mb-5 w-40" src={assets.logo} alt="" />
          <p className="w-full md:w-2/3 text-gray-600 leading-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex quos
            accusantium veniam expedita incidunt sunt? Explicabo sunt, iusto,
            architecto voluptatibus animi amet labore quae minima officia
            facilis alias quam molestias.
          </p>
        </div>

        {/* Center-Section */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>Home</li>
            <li>About us</li>
            <li>Contect us</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        {/* Right-Section */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-2 text-gray-600">
            <li>+1-121-456-7890</li>
            <li>Psychology777@gmail.com</li>
          </ul>
        </div>
      </div>
      <div>
        {/* --------Copyright text------------- */}
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025@ Prescripto - All Right Reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
