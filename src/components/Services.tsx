import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Hammer,
  Layers,
  Wrench,
  Box,
  Settings,
  Lightbulb,
  Thermometer,
  Shield,
  Wifi,
  ClipboardCheck,
  FileText,
} from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Civil & Interior Design",
    description:
      "Strategic office environments shaped by brand identity, spatial efficiency, and human-centric design principles.",
  },
  {
    icon: Hammer,
    title: "Turnkey Fit-Out Solutions",
    description:
      "Single-point responsibility delivering design, engineering, and construction with clarity and accountability.",
    featured: true,
  },
  {
    icon: Layers,
    title: "Modular Office Furniture",
    description:
      "Flexible, ergonomic furniture systems supporting evolving workplace requirements and future scalability.",
  },
  {
    icon: Wrench,
    title: "Workspace Renovation",
    description:
      "Phased transformation of existing offices with minimal disruption to ongoing operations.",
  },
  {
    icon: Box,
    title: "3D Visualization & Space Planning",
    description:
      "Photorealistic concepts and walkthroughs enabling confident design decisions before execution.",
  },
  {
    icon: Settings,
    title: "Project Management",
    description:
      "Structured planning, coordination, and quality control throughout the entire project lifecycle.",
  },
  {
    icon: Lightbulb,
    title: "Electrical & Lighting Systems",
    description:
      "Energy-efficient lighting, smart automation, and power infrastructure aligned with workspace needs.",
  },
  {
    icon: Thermometer,
    title: "HVAC Systems",
    description:
      "Comfort-driven climate solutions focusing on indoor air quality and energy efficiency.",
  },
  {
    icon: Shield,
    title: "Fire Protection & Plumbing",
    description:
      "Safety-first systems meeting statutory compliance and operational reliability standards.",
  },
  {
    icon: Wifi,
    title: "Communication & Security",
    description:
      "Secure networking, access control, and surveillance systems for modern enterprises.",
  },
  {
    icon: FileText,
    title: "Design Development & Detailing",
    description:
      "Detailed drawings and specifications ensuring design intent is accurately translated into execution.",
  },
  {
    icon: ClipboardCheck,
    title: "Authority Approvals & Compliance",
    description:
      "Coordination with statutory bodies to ensure approvals, safety norms, and regulatory compliance.",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const cardStagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
        delayChildren: 0.4,
      },
    },
  };

  return (
    <section
      id="services"
      ref={ref}
      aria-labelledby="services-heading"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-white via-emerald-50/60 to-white"
    >
      {/* SEO ONLY – invisible to users */}
      <p className="sr-only">
        Corporate office interior design and turnkey fit-out services in Chennai.
        UrbanSpaz Interiors provides end-to-end corporate interiors, workspace
        planning, execution, compliance, and project management services across India.
      </p>

      {/* Animated background elements */}
      <motion.div
        className="absolute top-20 left-0 w-80 h-80 bg-emerald-200/30 rounded-full blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, -80, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-32 right-0 w-96 h-96 bg-teal-200/25 rounded-full blur-3xl"
        animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center mb-32"
        >
          <div>
            <motion.span
              variants={item}
              className="inline-block text-sm uppercase tracking-widest text-emerald-600 font-semibold"
            >
              What We Do
            </motion.span>

            <h2
              id="services-heading"
              className="mt-6 text-4xl md:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight"
            >
              <motion.span variants={item} className="block">
                Capabilities That Shape
              </motion.span>
              <motion.span
                variants={item}
                className="block bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent"
              >
                Corporate Environments
              </motion.span>
            </h2>

            <motion.p
              variants={item}
              className="mt-8 text-lg text-gray-600 leading-relaxed max-w-xl"
            >
              We deliver integrated interior solutions designed to support
              performance, scalability, and long-term operational excellence.
            </motion.p>
          </div>

          {/* PREMIUM DELIVERY PANEL */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700 p-12 text-white shadow-2xl"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100"
              animate={{ x: [-400, 400] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
            />

            <h3 className="relative z-10 text-3xl font-bold mb-6">
              End-to-End Delivery Model
            </h3>
            <p className="relative z-10 text-white/90 text-lg leading-relaxed">
              From concept development and visualization to engineering,
              execution, and final handover — UrbanSpaz Interiors manages every
              phase with structured processes and clear accountability.
            </p>

            <motion.div
              className="absolute -top-4 -right-4 w-32 h-32 rounded-full border-4 border-white/20"
              animate={{ scale: [1, 1.4], opacity: [0.4, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          variants={cardStagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {services.map((service) => {
            const Icon = service.icon;
            const isFeatured = service.featured;

            return (
              <motion.div
                key={service.title}
                variants={item}
                whileHover={{
                  y: -16,
                  scale: isFeatured ? 1.05 : 1.04,
                  transition: { duration: 0.5, ease: "easeOut" },
                }}
                className={`group relative rounded-3xl p-8 backdrop-blur-xl border transition-all duration-500 ${
                  isFeatured
                    ? "bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border-emerald-300 shadow-2xl shadow-emerald-500/20"
                    : "bg-white/70 border-gray-200 hover:border-emerald-200 hover:shadow-xl"
                }`}
              >
                {/* FLAGSHIP SERVICE BADGE – PRESERVED */}
                {isFeatured && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.6 }}
                    className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg"
                  >
                    Flagship Service
                  </motion.div>
                )}

                <motion.div
                  className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-400/20 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none"
                  transition={{ duration: 0.6 }}
                />

                <div className="relative z-10 flex items-start gap-6">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 8 }}
                    transition={{ duration: 0.4 }}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${
                      isFeatured
                        ? "bg-gradient-to-br from-emerald-600 to-teal-600"
                        : "bg-emerald-100"
                    }`}
                  >
                    <Icon
                      size={28}
                      className={isFeatured ? "text-white" : "text-emerald-700"}
                    />
                  </motion.div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
