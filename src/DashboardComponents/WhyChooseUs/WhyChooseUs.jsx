import React from "react";
import { delay, motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import certifiedConsultant from "../../assets/certified-consultant.png";
import globalPartner from "../../assets/global-partner.png";
import implementation from "../../assets/Implementation.png";
import migrationSpecialist from "../../assets/migration-specialist.png";
import "./RotatingQuestionMark.css";
import styles from "./wcuCss.module.css";
import img from "../../assets/bg3.jpg";
//import img1 from "../assets/bg4.svg";
const WhyChooseUs = () => {
  const cardData = [
    {
      id: 1,
      image: globalPartner,
      title: "Global Partner",
    },
    {
      id: 2,
      image: certifiedConsultant,
      title: "Certified Consultant",
    },
    {
      id: 3,
      image: migrationSpecialist,
      title: "Migration Specialist",
    },
    {
      id: 4,
      image: implementation,
      title: "Implementation",
    },
  ];

  return (
    <Parallax>
      {" "}
      {/*speed={5}*/}
      <motion.section
        id="about"
        className="relative p-8 min-h-[90vh] h-auto w-full flex items-center justify-center overflow-hidden"
        //initial={{ opacity: 0, y: 50 }} // Start with opacity 0 and offset Y
        //whileInView={{ opacity: 1, y: 0 }} // Fade in and move up when in view
        //transition={{ duration: 1 }}
      >
        <div className={styles.area}>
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
        </div>
        <motion.div className="max-w-7xl mx-auto">
          <div className="py-8 flex flex-col items-center justify-center">
            <motion.h1
              className="z-10 relative text-5xl md:text-6xl font-extrabold"
              //initial={{ opacity: 0, y: -50 }}
              //whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 0.8 }}
            >
              Why Choose Us{" "}
              <motion.span
                className="inline-block text-5xl md:text-6xl font-extrabold w-8"
                animate={{
                  rotate: 360, // Rotate 360 degrees
                }}
                transition={{
                  repeat: Infinity, // Repeat infinitely
                  duration: 2, // Duration of each rotation
                  ease: "linear", // Smooth continuous rotation
                }}
              >
                ?
              </motion.span>
            </motion.h1>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-white p-8">
            {cardData.map((card) => (
              <motion.div
                key={card.id}
                className={`shadow-lg ${styles.card}`}
                //initial={{ opacity: 0, x: 50 }}
                //whileInView={{ opacity: 1, x: 0 }}
                //transition={{ duration: 1.2, delay: 0.2 }}
              >
                
                <div className="grid grid-rows-2"
                style={{
                  gridTemplateRows: '100px',
                }}>
                <h1 className="text-2xl flex text-center items-center h-10 relative z-10">{card.title}</h1>
                  <div
                    className="flex items-center rounded-xl backdrop-opacity-90 relative z-10 bg-[#e6d57a]"
                    style={{
                      backdropFilter: "blur(50px)", // Apply blur effect to the background behind the card
                WebkitBackdropFilter: "blur(50px)",
                    }}
                  >
                    <img src={card.image} alt={card.title} className="h-60 w-80" />
                  </div>
                  
                </div>
                <div className={`${styles['shine']}`}></div>
                <div className={`${styles['background']}`}>
                  <div className={`${styles['tiles']}`}>
                    <div className={`${styles.tile} ${styles['tile-1']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-2']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-3']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-4']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-5']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-6']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-7']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-8']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-9']}`}></div>
                    <div className={`${styles.tile} ${styles['tile-10']}`}></div>
                    
                  </div>
                  <div className={`${styles.line} ${styles['line-1']}`}></div>
                  <div className={`${styles.line} ${styles['line-2']}`}></div>
                  <div className={`${styles.line} ${styles['line-3']}`}></div>
                  
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>
    </Parallax>
  );
};

export default WhyChooseUs;
