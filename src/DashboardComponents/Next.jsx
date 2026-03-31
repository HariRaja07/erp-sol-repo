import React from "react";
import { delay, motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import dt from "../assets/delivery-team.png";
import ee from "../assets/extensive-experience.png";
import cs from "../assets/customized-solution.png";
import styles from "./NextCSS.module.css";
const Next = () => {

  const cardData = [
    {
      id: 1,
      image: dt,
      title: "Dedicated Delivery Team",
      description: "D4A Cloud ERP Solutions provide you with a dedicated delivery and support team to manage your SaaS products and their implementation.",
    },
    {
      id: 2,
      image: cs,
      title: "Customized",
      description: "We enquire, research, and analyze your business performances and challenges to integrate the type of SaaS Product your organization needs.",
    },
    {
      id: 3,
      image: ee,
      title: "Extensive Experience",
      description: "We carry extensive experience in implementing custom SaaS products to various business niches, making us capable of integrating top-notch for your company.",
    },
    
  ];

  return (
    <Parallax> {/*speed={5}*/}
      <motion.section id="about" className="relative py-20 min-h-screen w-full"
      >
        <div className={styles.area} >
            <ul className={styles.circles1}>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
            </ul>
    </div >
        <div className="max-w-7xl mx-auto px-6">
        {cardData.map((cd) => (
  <div
    key={cd.id}
    className="flex flex-col md:flex-row gap-12 p-8" // Use flex layout on medium screens and up
  >
    <motion.div
      className={`p-8 flex justify-center items-center rounded-xl ${
        cd.id % 2 === 0 ? "md:order-2" : "md:order-1"
      }`} // Adjust order based on the id (odd or even)
      style={{
        backgroundColor: "rgba(1, 60, 87, 0.604)",
        "--card-border-color": "#1e1e1e",
        "--card-box-shadow-1": "rgba(0, 0, 0, 0.05)",
        "--card-box-shadow-1-y": "3px",
        "--card-box-shadow-1-blur": "6px",
        "--card-box-shadow-2": "rgba(0, 0, 0, 0.1)",
        "--card-box-shadow-2-y": "8px",
        "--card-box-shadow-2-blur": "15px",
        borderColor: "var(--card-border-color)",
        boxShadow:
          "0px var(--card-box-shadow-1-y) var(--card-box-shadow-1-blur) var(--card-box-shadow-1), " +
          "0px var(--card-box-shadow-2-y) var(--card-box-shadow-2-blur) var(--card-box-shadow-2), " +
          "0 0 0 1px var(--card-border-color)",
        padding: "36px 16px 16px 16px",
        backdropFilter: "blur(10px)", // Apply blur effect to the background behind the card
        WebkitBackdropFilter: "blur(10px)", // For Safari support
      }}
    >
      <img
        src={cd.image}
        alt={cd.title}
        className="object-scale-down p-2 transition-all duration-300 transform"
      />
    </motion.div>

    <motion.div
      className={`flex flex-col justify-center items-center text-center ${
        cd.id % 2 === 0 ? "md:order-1" : "md:order-2"
      }`} // Adjust order based on the id (odd or even)
    >
      <span className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] to-[#9bfac1]">
        {cd.title}
      </span>
      <span className="text-lg font-semibold text-[#75c795]">
        {cd.description}
      </span>
    </motion.div>
  </div>
))}


        </div>
      </motion.section>
    </Parallax>
  );
};

export default Next;
