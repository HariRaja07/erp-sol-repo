import React, { useState, useEffect } from "react";
import "./App.css";
import "animate.css";
import { ParallaxProvider } from "react-scroll-parallax";
import { motion } from "framer-motion"; // Import framer-motion

import HeroSection from "./DashboardComponents/HeroSection";
import AboutSection from "./DashboardComponents/AboutSection";
import WhyChooseUs from "./DashboardComponents/WhyChooseUs/WhyChooseUs";
import Next from "./DashboardComponents/Next";
import Solutions from "./DashboardComponents/Solutions";
import Footer from "./components/Footer";
import Header from "./components/Header";

const Dashboard = () => {
  const [scrollPosition, setScrollPosition] = useState(0);

  const handleScroll = () => {
    setScrollPosition(window.scrollY);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const sectionVariants = {
    initial: {
      scale: 1,
      y: 0,
      transition: { duration: 0.7 },
      //boxShadow: "#353535",
      //borderRadius: "10px",
    },
    scrolled: {
      scale: 0.8,
      y: -50,
      //boxShadow: "#4e4e4e", // Apply shadow when shrinking
      //borderRadius: "5px", // Change border radius when shrinking
      transition: { duration: 0.7 },
    },
  };

  return (
    <ParallaxProvider>
      <motion.div
        className="font-sans"
        style={{ backgroundColor: "#000000" }}
        transition={{ duration: 0.5 }}
      >
        <Header />
        
        {/* Hero Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate={scrollPosition < 500 ? "initial" : "scrolled"}
          style={{ overflowX: "hidden", overflowY:"hidden" }}
        >
          <HeroSection />
        </motion.div>

        {/* About Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate={scrollPosition > 500 && scrollPosition < 1350 ? "initial" : "scrolled"}
          style={{ overflowX: "hidden", overflowY:"hidden" }}
        >
          <AboutSection />
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate={scrollPosition > 1350 && scrollPosition < 2250 ? "initial" : "scrolled"}
          style={{ overflowX: "hidden", overflowY:"hidden" }}
        >
          <WhyChooseUs />
        </motion.div>

        {/* Next Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate={scrollPosition > 2250 && scrollPosition < 3700 ? "initial" : "scrolled"}
          style={{ overflowX: "hidden", overflowY:"hidden" }}
        >
          <Next />
        </motion.div>

        {/* Solutions Section */}
        <motion.div
          variants={sectionVariants}
          initial="initial"
          animate={scrollPosition > 3700 && scrollPosition < 5000 ? "initial" : "scrolled"}
          style={{ overflowX: "hidden", overflowY:"hidden" }}
        >
          <Solutions />
        </motion.div>

        <Footer />
      </motion.div>
    </ParallaxProvider>
  );
};

export default Dashboard;
