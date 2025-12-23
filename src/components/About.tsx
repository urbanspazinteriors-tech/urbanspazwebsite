"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Award, Target, Users, Zap } from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Excellence",
    description: "Industry-aligned quality standards and refined craftsmanship",
  },
  {
    icon: Target,
    title: "Precision",
    description: "Detail-driven execution with measurable outcomes",
  },
  {
    icon: Users,
    title: "Partnership",
    description: "Collaborative delivery aligned with client objectives",
  },
  {
    icon: Zap,
    title: "Innovation",
    description: "Future-ready, efficient and scalable design solutions",
  },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : 0.4 + i * 0.12,
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section id="about" ref={ref} className="relative py-28 lg:py-32 overflow-hidden">
      {/* Subtle animated background gradient blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl"
        animate={{ x: [0, 100, 0], y: [0, -100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-teal-300/20 rounded-full blur-3xl"
        animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-teal-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(13,148,136,0.08),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.span
              variants={itemVariants}
              className="inline-block mb-6 text-sm font-semibold tracking-widest text-emerald-600 uppercase"
            >
              About UrbanSpaz Interiors
            </motion.span>

            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight mb-8">
              <motion.span variants={itemVariants} className="block">
                Crafting Corporate Spaces
              </motion.span>
              <motion.span
                variants={itemVariants}
                className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent"
              >
                With Precision & Vision
              </motion.span>
            </h2>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-6"
            >
              Backed by extensive leadership experience in corporate interior
              architecture and turnkey execution, <strong>based in Chennai</strong>, UrbanSpaz Interiors delivers
              structured, high-quality workplace solutions for modern enterprises.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-12"
            >
              Our integrated approach spans design development, engineering
              coordination, and <strong>turnkey office interior execution</strong>—ensuring predictable
              timelines, controlled costs, and premium outcomes aligned with
              corporate brand standards.
            </motion.p>

            {/* Trust Pills */}
            <motion.div className="flex flex-wrap gap-6" variants={itemVariants}>
              {[
                { title: "Process-Driven", sub: "Quality & Compliance" },
                { title: "Enterprise-Grade", sub: "Project Standards" },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.2, duration: 0.7 }}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="px-8 py-5 rounded-3xl bg-white/90 backdrop-blur-md border border-emerald-200 shadow-xl hover:shadow-2xl transition-all duration-400"
                >
                  <div className="font-bold text-emerald-700 text-lg">{item.title}</div>
                  <div className="text-sm text-gray-600 mt-1">{item.sub}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT FEATURES GRID */}
          <div className="grid grid-cols-2 gap-8 lg:gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                whileHover={{ y: -14, scale: 1.05 }}
                className="group relative rounded-3xl bg-white/90 backdrop-blur-xl border border-white/60 shadow-2xl transition-all duration-600 p-8 overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-2xl">
                    <feature.icon className="text-white" size={32} />
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-base">
                    {feature.description}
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

export default About;
