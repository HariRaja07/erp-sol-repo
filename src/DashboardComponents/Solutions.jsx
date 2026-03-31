import React from "react";
import { motion } from "framer-motion";
import { Parallax } from "react-scroll-parallax";
import { IoIosPeople } from "react-icons/io";
import { FaRegHandshake } from "react-icons/fa6";
import { LuCalculator } from "react-icons/lu";
import { RiTimerLine } from "react-icons/ri";
import { TbMessageChatbot } from "react-icons/tb";
import { IoIosStats } from "react-icons/io";
import "./Solution.css";
import "./SolutionPage.css";


const Solutions = () => {
  // Static data for cards
  const cardData = [
    {
      id: 1,
      icon: <IoIosPeople size={24} />,
      title: "Employee & Payroll Management",
      description:
        "From hiring, on-boarding and attendance management to time tracking, appraisals & Payroll we've got it all covered and attendance management to time tracking, appraisals & Payroll we've got it all covered.",
    },
    {
      id: 2,
      icon: <FaRegHandshake size={24} />,
      title: "Customer Relationship Management",
      description:
        "With our CRM consultants, engage with your potential customers across every channel via a single platform. Integrate and manage your online applications and correctly reach out to your prospects.",
    },
    {
      id: 3,
      icon: <LuCalculator size={24} />,
      title: "Accounting & Inventory Management",
      description:
        "Our online accounting software that manages your finances, tracks your inventory, automates business workflows, and helps you work collectively across departments. We offer best Accounting finance software in Qatar.",
    },
    {
      id: 4,
      icon: <RiTimerLine size={24} />,
      title: "Project Management",
      description:
        "We help you plan your project activities, assign work, manage resources and collaborate with your team better to get things done on time. We provide our expert project management services in Qatar.",
    },
    {
      id: 5,
      icon: <TbMessageChatbot size={24} />,
      title: "Chatbot & Helpdesk",
      description:
        "From increasing your agents' productivity, to crunching through performance metrics, to working in sync with other apps that you use, get to the core of your customer service efforts. Get HelpDesk Ticketing Software in Qatar.",
    },
    {
      id: 6,
      icon: <IoIosStats size={24} />,
      title: "Business Intelligence",
      description:
        "Transform huge amounts of raw data into actionable reports and dashboards. With the help of our business intelligence software take your business to new heights.",
    },
  ];

  return (
    <Parallax>
      <motion.section
        id="solutions"
        className="z-0 relative py-20 w-full min-h-[90vh] flex justify-center items-center overflow-hidden"
      >
        <div className="area" >
            <ul className="circles">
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
        <div className="max-w-7xl mx-auto px-6 flex justify-center items-center">
          <div className="relative z-10 px-6 py-8 flex flex-col items-center justify-center">
            <motion.h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#24936B] to-[#24936B]">
              Saas Solutions We Offer
            </motion.h1>
          </div>
          <div
            className="grid grid-cols-3 gap-8"
            style={{ gridTemplateColumns: "repeat(3, 300px)" }}
          >
            {cardData.map((card) => (
              <div key={card.id} className="card">
                <span className="icon">{card.icon}</span>
                <h4>{card.title}</h4>
                <p>{card.description}</p>
                <div className="shine"></div>
                <div className="background">
                  <div className="tiles">
                    <div className="tile tile-1"></div>
                    <div className="tile tile-2"></div>
                    <div className="tile tile-3"></div>
                    <div className="tile tile-4"></div>
                    <div className="tile tile-5"></div>
                    <div className="tile tile-6"></div>
                    <div className="tile tile-7"></div>
                    <div className="tile tile-8"></div>
                    <div className="tile tile-9"></div>
                    <div className="tile tile-10"></div>
                  </div>
                  <div className="line line-1"></div>
                  <div className="line line-2"></div>
                  <div className="line line-3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </Parallax>
  );
};

export default Solutions;
