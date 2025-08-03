






import React from "react";
import { motion } from "framer-motion";

const Banner = () => {
  return (
    <motion.section
      className="text-gray-800 dark:text-gray-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
        <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
          <motion.h1
            className="text-5xl font-bold leading-none sm:text-6xl"
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.2 }}
          >
            Online Group-Study 
            <span className="text-pink-600 text-pink-400">We're a family.</span>
            {/* <span className="text-violet-600 dark:text-violet-400">We're a family.</span> */}
          </motion.h1>

          <motion.p
            className="mt-6 mb-8 text-lg sm:mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
          Submits Assighnments,
            <br className="hidden md:inline lg:hidden" />
           Create your own.All in One Place.
          </motion.p>

          <motion.div
            className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <a
              rel="noopener noreferrer"
              href="/register"
              className="px-8 py-3 text-lg font-semibold rounded bg-pink-600 text-white hover:bg-violet-700 transition-colors"
            >
              Get Started
            </a>
            <a
              rel="noopener noreferrer"
              href="/features"
              className="px-8 py-3 text-lg font-semibold border rounded border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Learn More
            </a>
          </motion.div>
        </div>

        <motion.div
          className="flex items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <img
            // src="https://i.ibb.co.com/NdrtXNYX/j.jpg"

            src="https://i.ibb.co/kgCPLQKm/str3.jpg"

            alt="Job application tracking dashboard"
            className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128"
          />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Banner;