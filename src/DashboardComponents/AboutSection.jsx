import React from "react";
import { delay, motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import mondayP from "../assets/monday-partner.png";
import zohoP from "../assets/zoho-partner.png";
import tallyP from "../assets/tally-partner.png";
import styles from "./aboutCss.module.css";
const AboutSection = () => {
  const aboutData = [
    {
      id: 1,
      content:
        "D4A Cloud ERP Solutions is a trusted SaaS Consulting Partner, certified to help businesses customize, integrate, and implement SaaS products across various industries. Once your customized system is live, we provide training, first-level customer support, and maintain ongoing relationships.",
    },
    {
      id: 2,
      content:
        "With over 10 years of experience, we specialize in cloud-based ERP and CRM solutions. We provide comprehensive services from technology planning and deployment to SaaS application integration, maintenance, and data management. We also offer expertise in Zoho’s industry-specific vertical solutions.",
    },
    {
      id: 3,
      content:
        "Our services empower SMBs and enterprises to streamline and transform their business processes while establishing deeper connections with customers in innovative ways.",
    },
  ];
  return (
    <Parallax>
      {" "}
      {/*speed={5}>*/}
      <section
        id="about"
        className="relative py-20 w-full min-h-100vh h-auto"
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
          <motion.div
            className="relative z-10 px-6 py-8 flex flex-col items-center justify-center"
            //initial={{ opacity: 0.5, y: 30 }} // Start with opacity 0 and offset Y
            //whileInView={{ opacity: 1, y: 0 }} // Fade in and move up when in view
            //</div>transition={{ duration: 1 }}
          >
            <motion.h1
              className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#6082bd] "
              //initial={{ opacity: 0, y: -50 }}
              //whileInView={{ opacity: 1, y: 0 }}
              //transition={{ duration: 0.8 }}
            >
              We are certified SaaS Consultants
            </motion.h1>
            {aboutData.map((d) => (
              <motion.div
              key={d.id}
              className="text-lg md:text-xl font-semibold tracking-tight mt-14 text-[#A1A1AA] p-4 rounded-lg text-center"
              style={{
                backgroundColor: "rgba(24, 24, 27, 0.6)", // Semi-transparent background for glass effect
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
              {/* Your content here */}
            
                <span>{d.content}</span>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
            //initial={{ opacity: 0, x: 50 }}
            //whileInView={{ opacity: 1, x: 0 }}
            //transition={{ duration: 2.4, delay: 0.8 }}
          >
            <div className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img
                  src={zohoP}
                  alt="zoho-partner"
                  className="w-auto h-24 bg-white p-2 rounded-2xl"
                />
              </a>
            </div>
            <div className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img
                  src={tallyP}
                  alt="tally-partner"
                  className="w-auto h-24 bg-white p-2 rounded-2xl"
                />
              </a>
            </div>
            <div className="bg-transparent p-8 rounded-xl shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 transform flex justify-center">
              <a href="">
                <img
                  src={mondayP}
                  alt="monday-partner"
                  className="w-auto h-24 bg-white p-2 rounded-2xl"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Parallax>
  );
};

export default AboutSection;
