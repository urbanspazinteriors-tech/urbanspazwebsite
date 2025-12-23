import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Play,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

/* ---------------------------------- */
/* Animation variants (premium & safe) */
/* ---------------------------------- */
const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

/* ---------------------------------- */

const slides = [
  {
    image: "/images/hero/hero-office-1.webp",
    eyebrow: "Corporate Interior Specialists",
    title: "Designing Corporate Workspaces",
    highlight: "That Elevate Performance",
    description:
      "Premium corporate interior design and turnkey fit-out solutions for modern offices and commercial environments.",
  },
  {
    image: "/images/hero/hero-office-2.webp",
    eyebrow: "Smart Office Design",
    title: "Future-Ready",
    highlight: "Corporate Workspaces",
    description:
      "Functional, scalable, and technology-driven office interiors designed for productivity and business growth.",
  },
  {
    image: "/images/hero/hero-office-3.webp",
    eyebrow: "Turnkey Fit-Out Experts",
    title: "From Concept",
    highlight: "To Completion",
    description:
      "End-to-end interior execution with quality control, timelines, and complete cost certainty.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Preload first hero image */}
      <link
        rel="preload"
        as="image"
        href="/images/hero/hero-office-1.webp"
      />

      {/* Background slideshow */}
      <AnimatePresence>
        <motion.div
          key={current}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[current].image})` }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0.4 : 1.2,
            ease: "easeInOut",
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/65" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            variants={container}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Eyebrow */}
            <motion.span
              variants={fadeUp}
              className="inline-block px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300 text-sm backdrop-blur"
            >
              {slides[current].eyebrow}
            </motion.span>

            {/* H1 (ONLY ONE PER PAGE) */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              {slides[current].title}
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
                {slides[current].highlight}
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={fadeUp}
              className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
            >
              {slides[current].description}
            </motion.p>

            {/* CTA */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
            >
              <button
                onClick={() => scrollTo("#contact")}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-emerald-500/30 transition"
              >
                Get a Quote <ArrowRight className="inline ml-2" size={20} />
              </button>

              <button
                onClick={() => scrollTo("#services")}
                className="px-8 py-4 bg-white/10 border border-white/20 text-white rounded-lg font-semibold text-lg backdrop-blur hover:bg-white/20 transition"
              >
                <Play className="inline mr-2" size={18} />
                View Our Expertise
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Arrows */}
      <button
        onClick={() =>
          setCurrent((current - 1 + slides.length) % slides.length)
        }
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white transition"
        aria-label="Previous slide"
      >
        <ChevronLeft size={40} />
      </button>

      <button
        onClick={() => setCurrent((current + 1) % slides.length)}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white transition"
        aria-label="Next slide"
      >
        <ChevronRight size={40} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`w-2.5 h-2.5 rounded-full transition ${
              current === i ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
