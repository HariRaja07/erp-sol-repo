import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useScroll } from "framer-motion";  // import useScroll from Framer Motion
import icon from "../assets/image.png";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Handle scroll effect
  useEffect(() => {
    const unsubscribe = scrollY.onChange((latestScrollY) => {
      if (latestScrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    });

    // Cleanup the effect when the component unmounts
    return () => unsubscribe();
  }, [scrollY]);

  return (
    <header className="relative w-full bg-[#000000] shadow-2xl">
      {/* Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 w-full bg-[#000000] py-4 px-32 flex items-center z-50 transition-all duration-300 ${scrolled ? 'bg-opacity-100 justify-between' : 'bg-opacity-100 justify-start'}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: scrolled ? 1 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className={`${scrolled ? 'opacity-100' : 'opacity-0'}`}
          initial={{ opacity: 0 }}
          animate={{
            opacity: scrolled ? 1 : 0,
            y: scrolled ? 0 : 0,  // Moves the logo upwards as you scroll
            scale: scrolled ? 1 : 0.5  // Shrinks the logo as you scroll
          }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center space-x-4">
            <img
              src={icon}
              alt="Company Logo"
              className="w-auto h-16 transition-all duration-300"
            />
            <div className="flex flex-col">
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] via-[#f0ee92] to-[#9bfac1]">D4A Cloud ERP Solutions</span>
            <span className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#F5F7F8] via-[#F5F7F8] to-[#FFFFFF]">Drive For Automation</span>
            </div>
            
          </div>
        </motion.div>

        {/* Navbar Links with Hoverable Dropdown Menu */}
        <div className="flex space-x-6 text-lg font-semibold p-2 rounded-lg">
          <NavbarItem title="Home" href="/" /> {/* Normal Link */}
          <NavbarItem title="Vertical Solutions" href="/vertical-solutions" subItems={["Property Management", "ReadyMix Management", "People Management"]} />
          <NavbarItem title="Zoho" href="/zoho" subItems={["Zoho ERP", "Zoho CRM", "Zoho Books", "Zoho People", "Zoho Recruit", "Zoho Sales IQ - Live Chat"]} />
          <NavbarItem title="Monday.com" href="/monday" /> {/* Normal Link */}
          <NavbarItem title="Tally" href="/tally" /> {/* Normal Link */}
          <NavbarItem title="Our Clients" href="/clients" subItems={["Client Testimonials",]} /> {/* Normal Link */}
          <NavbarItem title="Contact" href="/contact" subItems={["Careers",]}  /> {/* Normal Link */}
          <NavbarItem title="Events" href="/events" /> {/* Normal Link */}
          <NavbarItem title="More" href="/more" subItems={["Schedule Appointment",]} /> {/* Normal Link */}
        </div>
      </motion.nav>

      {/* Logo and Company Name (below Navbar) */}
      <motion.div
        className={`relative mt-20 w-full bg-[#000000] text-white flex justify-center items-center py-24 ${scrolled ? 'opacity-100' : 'opacity-100'}`}
        initial={{ opacity: 1 }}
        animate={{
          opacity: scrolled ? 0 : 1,
          y: scrolled ? -50 : 0,  // Moves the logo upwards as you scroll
          scale: scrolled ? 0.5 : 1  // Shrinks the logo as you scroll
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center space-x-4">
          <img
            src={icon}
            alt="Company Logo"
            className="w-auto h-36 transition-all duration-300"
          />
          <div className="flex flex-col justify-end">
          <span className=" text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] via-[#f0ee92] to-[#9bfac1]">D4A Cloud ERP Solutions</span>
          <span className=" text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] via-[#f0ee92] to-[#9bfac1]">Drive For Automation</span>
          </div>
        </div>
      </motion.div>
    </header>
  );
};

// NavbarItem Component for Dropdown Menu
const NavbarItem = ({ title, href, subItems }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* For regular links */}
      <div className="p-2 text-transparent bg-clip-text bg-gradient-to-r from-[#9ed4f7] to-[#9bfac1] rounded-lg">
        <a href={href}>{title}</a>
      </div>

      {/* Render Dropdown Menu only if subItems exist */}
      {subItems && subItems.length > 0 && isHovered && (
        <motion.div
          className="absolute drop-shadow-2xl bg-blend-multiply left-0 right-0 mt-1 w-48 bg-[#111113] text-white rounded-b-lg shadow-lg p-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          <ul>
            {subItems.map((item, index) => (
              <li key={index}>
                <a href={`#${item.toLowerCase().replace(" ", "-")}`} className="block px-4 py-2">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
};

export default Header;
