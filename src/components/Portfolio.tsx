"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const [activeIndex, setActiveIndex] = useState(-1);

  // ✅ Correct path: /images/portfolio
  const photos = Array.from({ length: 20 }, (_, i) => ({
    src: `/images/portfolio/photo${i + 1}.webp`,
    // SEO-optimized alt text (not visible)
    alt: `Corporate office interior project in Chennai ${i + 1}`,
  }));

  return (
    <section
      id="portfolio"
      ref={ref}
      aria-labelledby="portfolio-heading"
      className="py-28 bg-gradient-to-b from-gray-50 to-white"
    >
      {/* SEO ONLY – invisible context */}
      <p className="sr-only">
        Portfolio of corporate office interior projects completed by UrbanSpaz
        Interiors in Chennai and across India. Showcasing turnkey office fit-outs,
        workspaces, boardrooms, and enterprise environments.
      </p>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
            Our Work
          </span>

          <h2
            id="portfolio-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-6"
          >
            Portfolio Highlights
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Corporate interiors, workspaces, boardrooms, and collaboration
            environments delivered by our team.
          </p>

          <p className="text-sm text-gray-500 italic mt-4">
            Representative imagery. Client confidentiality maintained.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {photos.map((photo, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              onClick={() => setActiveIndex(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-gray-100 shadow-sm hover:shadow-lg transition-shadow"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </motion.button>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-600 mb-6">
            Need detailed case studies or project walkthroughs?
          </p>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-10 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl hover:shadow-lg hover:scale-[1.03] transition-all"
          >
            Request Portfolio Deck
          </button>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={activeIndex >= 0}
        index={activeIndex}
        close={() => setActiveIndex(-1)}
        slides={photos}
      />
    </section>
  );
}
