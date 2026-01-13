import React, { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { studentJourney } from "../../constant/Home/studentJourney";

const StudentJourney = () => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    if (sliderRef.current) {
      const scrollAmount = 300;
      if (direction === "left") {
        sliderRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <section className="py-20 md:py-24 relative overflow-hidden gradient-light">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-navy-100/30 via-blue-100/20 to-transparent rounded-full -translate-x-48 -translate-y-48"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-100/20 via-navy-100/30 to-transparent rounded-full translate-x-48 translate-y-48"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Enhanced Header with DM Serif Text */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <Star className="w-6 h-6 text-navy-600 fill-navy-600" />
            {/* DM Serif Text for title */}
            <h2 className="font-title text-3xl md:text-4xl font-bold text-gradient-navy">
              Key Highlights of Our School
            </h2>
            <Star className="w-6 h-6 text-navy-600 fill-navy-600" />
          </div>
          <motion.div
            className="h-1.5 w-24 gradient-navy mx-auto mb-8 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: "6rem" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          {/* Urbanist for description */}
          <p className="text-navy-700 max-w-2xl mx-auto text-lg md:text-xl">
            Discover the exceptional features and facilities that make Vidya
            Prabodhini Prashala a premier educational institution.
          </p>
        </motion.div>

        {/* Desktop Slider */}
        <div className="hidden lg:flex items-center relative">
          {/* Left Chevron */}
          <motion.button
            onClick={() => scroll("left")}
            className="font-secondary absolute -left-16 z-10 p-4 gradient-navy text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/20"
            aria-label="Previous highlights"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronLeft className="w-7 h-7" />
          </motion.button>

          {/* Slider */}
          <div
            ref={sliderRef}
            className="flex gap-8 overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scrollbar px-4"
          >
            {studentJourney.items.map((item, index) => (
              <motion.div
                key={item.id}
                className="flex-none w-96 bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 snap-start group hover:-translate-y-2 backdrop-blur-sm border border-navy-100"
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="relative h-64 bg-gradient-to-br from-navy-50 to-blue-50 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/20 to-transparent"></div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-navy-50 to-blue-50 rounded-xl flex items-center justify-center">
                      <div className="w-6 h-6 gradient-navy rounded-md"></div>
                    </div>
                    {/* DM Serif Text for card titles */}
                    <h3 className="font-title text-2xl font-bold text-navy-800 group-hover:text-navy-700 transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>
                  {/* Urbanist for card descriptions */}
                  <p className="text-navy-600 text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Chevron */}
          <motion.button
            onClick={() => scroll("right")}
            className="font-secondary absolute -right-16 z-10 p-4 gradient-navy text-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/20"
            aria-label="Next highlights"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ChevronRight className="w-7 h-7" />
          </motion.button>
        </div>

        {/* Mobile Horizontal Scroll */}
        <div className="lg:hidden">
          <div className="flex gap-6 overflow-x-auto pb-8 scroll-smooth snap-x snap-mandatory px-2">
            {studentJourney.items.map((item, index) => (
              <motion.div
                key={item.id}
                className="flex-none w-80 bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 snap-start border border-navy-100"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="h-48 bg-gradient-to-br from-navy-50 to-blue-50 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  {/* DM Serif Text for mobile card titles */}
                  <h3 className="font-title text-xl font-bold text-navy-800 mb-3">
                    {item.title}
                  </h3>
                  {/* Urbanist for mobile descriptions */}
                  <p className="text-navy-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentJourney;
