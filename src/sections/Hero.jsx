import { Element } from "react-scroll";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../components/Button.jsx";
import { useState, useEffect } from "react";

const Hero = () => {
  const titles = [
    "Frontend Developer",
    "Frontend Developer",
    "Frontend Developer",
    "Frontend Developer",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % titles.length);
    }, 2000); // 2 sec baad title change
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative pt-52 pb-20 max-lg:pt-48 max-lg:pb-36 max-md:pt-28 max-md:pb-20">
      <Element name="hero">
        <div className="container">
          {/* TEXT ANIMATION */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="data relative z-2 max-w-512 max-lg:max-w-388 max-md:max-w-full max-md:text-center"
          >
            {/* Cycling Titles */}
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                className="caption small-2 uppercase text-p3 max-md:text-base max-md:mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                {titles[index]}
              </motion.div>
            </AnimatePresence>

            <motion.h1
              className="mb-6 h1 text-p4 uppercase max-lg:mb-7 max-lg:h2 max-md:mb-4 max-md:text-4xl max-md:leading-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Hello,  I'm <span className="mb-6 h1 text-p4 uppercase max-lg:mb-7 max-lg:h2 max-md:mb-4 max-md:text-4xl max-md:leading-tight bg-gradient-to-r from-[#FF64FF] via-[#4DC8FF] to-[#FFD64D] bg-clip-text text-transparent font-bold text-4xl">
                Abhishek
              </span>

            </motion.h1>

            <motion.p
              className="max-w-440 mb-14 body-1 max-md:mb-8 max-md:text-sm max-md:leading-relaxed max-md:mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Frontend Developer with a love for creating smooth, interactive web experiences. I build everything from pixel-perfect Frontend , writing clean code and chasing big dreams along the way.
            </motion.p>

            <motion.a
              href="/assets/Abhishek_Pipriye_Frontend.pdf"
              download="Abhishek_Pipriye_Resume.pdf"
              className="inline-block max-md:w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <Button
                icon="/images/zap.svg"
                className="w-auto max-md:w-full max-md:justify-center max-md:text-base max-md:py-3 max-md:px-6 hover:scale-105 transition-transform"
              >
                Download Resume
              </Button>
            </motion.a>
          </motion.div>

          {/* IMAGE ANIMATION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
            className="absolute -top-32 left-[calc(50%-340px)] w-[1230px] pointer-events-none hero-img_res max-md:fixed max-md:inset-0 max-md:w-full max-md:h-full"
          >
            <img
              src="/images/hero.png"
              className="size-1230 max-lg:h-auto max-md:w-full max-md:h-full max-md:object-cover max-md:opacity-20"
              alt="hero"
            />
          </motion.div>
        </div>
      </Element>
    </section>
  );
};

export default Hero;
