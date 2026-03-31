import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-scroll";
import { Parallax } from "react-scroll-parallax";
import monday from "../assets/monday.png";
import zoho from "../assets/zoho.png";
import tally from "../assets/tally.png";
import { PiCursorClickDuotone } from "react-icons/pi";
import img from "../assets/background.png";
import styles from "./HeroCSS.module.css";

const HeroSection = () => {
  //const { scrollYProgress } = useScroll();
  //const parallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  return (
      <motion.section
        id="hero"
        className={`relative w-full min-h-[57vh] h-auto bg-cover bg-center flex flex-col space-y-4 justify-center items-center text-center ${styles.dummy}`}
        //style={{
          //backgroundImage: `url(${img})`,
          //backgroundAttachment: "fixed", // Parallax effect
          
        //}}
        //initial={{ opacity: 0 }} // Initial state (invisible)
        //whileInView={{ opacity: 1 }} // Animates to full opacity when section is in view
        //transition={{ duration: 1 }} // Smooth animation duration
      >
        {/*<motion.div
          className="absolute inset-0 bg-black opacity-70"
          // Moves the background with parallax effect
        />*/}
        <div className="relative z-10 px-6 py-8 flex flex-col items-center justify-center">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#015991] to-[#018536]"
            //initial={{ opacity: 0, y: -50 }}
            //whileInView={{ opacity: 1, y: 0 }}
            //transition={{ duration: 0.8 }}
          >
            TRANSFORM YOUR BUSINESS
          </motion.h1>
          <motion.p
            className="text-4xl md:text-5xl font-bold tracking-tight mt-4 text-transparent bg-clip-text bg-gradient-to-r from-[#014069] to-[#016b2c]"
            //initial={{ opacity: 0, y: -30 }}
            //whileInView={{ opacity: 1, y: 0 }}
            //transition={{ duration: 1.2, delay: 0.2 }}
          >
            WITH WORLD-CLASS AUTOMATION SOFTWARE
          </motion.p>
          <motion.a
            href="#about"
            className="flex flex-row space-x-2 items-center mt-8 inline-block px-8 py-4 border border-2 border-[#015991] font-semibold text-white text-xl rounded-lg transition-all duration-100 transform hover:bg-gradient-to-r from-[#002740] to-[#013817] hover:border-transparent"
            //initial={{ opacity: 0, scale: 0.8 }}
            //whileInView={{ opacity: 1, scale: 1 }}
            //transition={{ duration: 1.5, delay: 0.4 }}
          >
            <span>Get Started</span>
            <PiCursorClickDuotone />
          </motion.a>
        </div>
        <div className="relative max-w-7xl p-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl flex justify-center"
              //initial={{ opacity: 0, y: -10 }}
              //whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 1.7, delay: 0.6 }}
            >
              <a href="">
                <img
                  src={zoho}
                  alt="zoho"
                  className="w-auto h-24 bg-[#E5E5E5] p-2 rounded-2xl"
                />
              </a>
            </motion.div>
            <motion.div
              className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl flex justify-center"
              //initial={{ opacity: 0, y: -10 }}
              //whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 1.7, delay: 0.6 }}
            >
              <a href="">
                <img
                  src={tally}
                  alt="zoho"
                  className="w-52 h-24 bg-[#E5E5E5] p-2 rounded-2xl"
                />
              </a>
            </motion.div>
            <motion.div
              className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl flex justify-center"
              //initial={{ opacity: 0, y: -10 }}
              //whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 1.7, delay: 0.6 }}
            >
              <a href="">
                <img
                  src={monday}
                  alt="zoho"
                  className="w-52 h-24 bg-[#E5E5E5] p-2 rounded-2xl"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </motion.section>
  );
};

export default HeroSection;

/*

import React from "react";
import monday from "../assets/monday.png";
import zoho from "../assets/zoho.png";
import tally from "../assets/tally.png";
import { PiCursorClickDuotone } from "react-icons/pi";
import { FaArrowDown } from "react-icons/fa6";
import img from "../assets/img2.jpg";

const HeroSection = () => {
    return(
        <section id="hero"
        className="relative w-full h-screen bg-cover bg-center flex flex-col space-y-4 justify-center items-center text-center"
        style={{
          backgroundImage: `url(${img})`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-70"></div>
          <div className="relative z-10 px-6 py-8 flex flex-col items-center justify-center">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] to-[#9bfac1] opacity-0 animate__animated animate__fadeIn animate__delay-1s">
              TRANSFORM YOUR BUSINESS
            </h1>
            <p className="text-4xl md:text-5xl font-bold tracking-tight mt-4 opacity-0 animate__animated animate__fadeIn animate__delay-2s text-transparent bg-clip-text bg-gradient-to-r from-[#fc747f] to-[#f7cb6a]">
              WITH WORLD-CLASS AUTOMATION SOFTWARE
            </p>
            <a
              href="#features"
              className="flex flex-row space-x-2 items-center mt-8 inline-block px-8 py-4 bg-gradient-to-r from-[#006eb9] to-[#029d3f] font-semibold text-white text-xl rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:from-[#01578f] hover:to-[#018a38] opacity-0 animate__animated animate__fadeIn animate__delay-3s"
            >
              <span>Get Started</span>
              <PiCursorClickDuotone />
            </a>
        </div>
        <div className="max-w-7xl p-2">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-gray-900 p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img src={zoho} alt="zoho" className="w-auto h-24 bg-white p-2 rounded-2xl" />
              </a>
            </div>
            <div className="bg-gray-900 p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img src={tally} alt="zoho" className="w-52 h-24 bg-white p-2 rounded-2xl" />
              </a>
            </div>
            <div className="bg-gray-900 p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img src={monday} alt="zoho" className="w-52 h-24 bg-white p-2 rounded-2xl" />
              </a>
            </div>
          </div>
        </div>
        
      </section>
    );
};

export default HeroSection;

*/
