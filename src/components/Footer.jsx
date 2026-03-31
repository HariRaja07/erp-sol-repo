import React from "react";
import { FaTwitter, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

import { IoMdMail } from "react-icons/io";
import { MdCall } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import qfz from "../assets/qfz.png";
import icon from "../assets/image.png";
import zoho from "../assets/zoho-partner.png";

const Footer = () => {
  return (
    <motion.div className="bg-[#1e1e1e] text-white py-12">
      <div className="container mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col">
          <span className="text-5xl font-semibold tracking-tight p-2">
            GET IN TOUCH
          </span>
          <div className="flex flex-row space-x-2 items-center border-b p-2">
            <IoMdMail className="w-11 h-11 p-2 border-r" />
            <a href="sales@d4aonline.com">sales@d4aonline.com</a>
            <span>/</span>
            <a href="support@d4aonline.com">support@d4aonline.com</a>
          </div>
          <div className="flex flex-row space-x-2 items-center p-2">
            <MdCall className="w-11 h-11 p-2 border-r" />
            <span>+975 55658050</span>
            <span>/</span>
            <span>+974 50110221</span>
          </div>
        </div>
        <div className="flex flex-col">
        <span className="text-5xl font-semibold tracking-tight p-2 text-center">
          Follow Us
        </span>
        <div className="flex justify-center space-x-8 p-2">
          <a
            href="https://github.com"
            className="text-3xl hover:text-gray-400 transition duration-300"
          >
            <FaYoutube />
          </a>
          <a
            href="https://twitter.com"
            className="text-3xl hover:text-gray-400 transition duration-300"
          >
            <FaTwitter />
          </a>
          <a
            href="https://linkedin.com"
            className="text-3xl hover:text-gray-400 transition duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com"
            className="text-3xl hover:text-gray-400 transition duration-300"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://github.com"
            className="text-3xl hover:text-gray-400 transition duration-300"
          >
            <FaInstagram />
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <div className="flex flex-row items-center border-b p-2">
        <img src={icon} alt="icon" className="w-60 h-auto items-center" />
        <div className="flex flex-col">
        <span className="text-4xl font-bold">D4A Cloud ERP Solutions</span>
        <span className="text-1xl font-bold">Drive For Automation</span>
        </div>
        
        </div>
        <div className="flex flex-row items-center p-2">
        <img src={zoho} alt="zoho" className="w-60 h-auto items-center p-2 border-r" />
        <img src={qfz} alt="qfz" className="w-60 h-auto items-center ml-2 p-2 bg-gray-500 rounded-2xl" />
        </div>
        
      </div>
      </div>
      <p className="text-center text-gray-400 mt-6 border-t border-gray-700 p-2">
      Copyright © 2022 D4A Cloud ERP Solutions QFZ LLC. All rights reserved.
      </p>
      </div>
      
    </motion.div>
  );
};

export default Footer;
