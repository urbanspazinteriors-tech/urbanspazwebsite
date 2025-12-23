"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import {
  CheckCircle2,
  Clock,
  Shield,
  TrendingUp,
  Users,
  Sparkles,
  Award,
} from "lucide-react";

const strengths = [
  {
    icon: CheckCircle2,
    title: "Uncompromising Build Quality",
    description:
      "Engineered specifications, premium materials, vetted vendors, and auditable quality checks at every stage.",
  },
  {
    icon: Clock,
    title: "Predictable, Boardroom-Safe Timelines",
    description:
      "Front-loaded planning, frozen scopes, and milestone governance — ensuring clarity from kickoff to handover.",
  },
  {
    icon: Shield,
    title: "Compliance Built In",
    description:
      "Fire, safety, and statutory compliance integrated from design through execution — never an afterthought.",
  },
  {
    icon: TrendingUp,
    title: "True Turnkey Ownership",
    description:
      "One accountable team manages strategy, design, approvals, execution, and handover — eliminating vendor risk.",
    featured: true,
  },
  {
    icon: Users,
    title: "Enterprise-Seasoned Leadership",
    description:
      "Led by senior professionals experienced in live corporate environments, SLAs, and multi-stakeholder alignment.",
  },
  {
    icon: Sparkles,
    title: "Future-Ready Workspaces",
    description:
      "Flexible layouts and systems designed for hybrid work, scalability, and evolving sustainability expectations.",
  },
];

// Safe, accurate, and powerful stats
const stats = [
  { value: 98, suffix: "%", label: "Client Satisfaction\n(Post-Project Feedback)" },
  { value: 99, suffix: "%", label: "On-Time Delivery\n(Across Active Projects)" },
  { value: 20, suffix: "+", label: "Years of Combined\nLeadership Experience" },
  { value: 500, suffix: "+", label: "Enterprise Projects Delivered\nby Leadership Team" },
];

const WhyChooseUs = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });
  const [counted, setCounted] = useState(false);

  useEffect(() => {
    if (isInView) setCounted(true);
  }, [isInView]);

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="why-choose-us"
      ref={ref}
      className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-br from-slate-950 via-teal-950 to-emerald-950 scroll-mt-28"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.15),transparent_60%),radial-gradient(circle_at_80%_20%,rgba(13,148,136,0.15),transparent_60%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={item}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16 lg:mb-24"
        >
          <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm font-semibold uppercase tracking-widest mb-6">
            <Award className="mr-2 h-5 w-5" />
            Chennai-Based Enterprise Partner
          </span>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Why India’s Leading Enterprises
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Choose UrbanSpaz
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Disciplined execution for boardroom confidence — predictable timelines,
            built-in compliance, and turnkey ownership.
          </p>
        </motion.div>

        {/* Strengths Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-20 lg:mb-24"
        >
          {strengths.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              whileHover={{ y: -10, scale: 1.03 }}
              className={`group relative rounded-3xl p-8 bg-white/5 backdrop-blur-xl border transition-all duration-700 overflow-hidden ${
                s.featured
                  ? "border-emerald-400/60 shadow-2xl shadow-emerald-500/20"
                  : "border-white/10 hover:border-emerald-400/50"
              }`}
            >
              {s.featured && (
                <>
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-400" />
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 opacity-60" />
                </>
              )}

              <motion.div
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-6 shadow-xl group-hover:scale-110 transition-transform duration-500"
                whileHover={{ rotate: 8 }}
              >
                <s.icon className="text-white" size={28} />
              </motion.div>

              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-gray-300 text-base leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -8, scale: 1.05 }}
              className="text-center p-8 bg-white/8 backdrop-blur-xl rounded-3xl border border-white/10 hover:border-emerald-400/40 transition-all duration-500 shadow-xl"
            >
              <div className="text-5xl md:text-6xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent mb-4 flex items-center justify-center">
                <CountUp end={stat.value} active={counted} />
                <span className="text-4xl md:text-5xl ml-1">{stat.suffix}</span>
              </div>

              <p className="text-gray-300 text-sm md:text-base uppercase tracking-wide leading-relaxed whitespace-pre-line">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Smooth & reliable CountUp component
const CountUp = ({ end, active }: { end: number; active: boolean }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(end);
      return;
    }

    let current = 0;
    const increment = end / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setValue(end);
        clearInterval(timer);
      } else {
        setValue(Math.floor(current));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [end, active]);

  return <>{value}</>;
};

export default WhyChooseUs;