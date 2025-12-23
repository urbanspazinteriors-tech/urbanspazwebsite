import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, PenTool, Hammer, CheckCircle2, Leaf, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Lightbulb,
    title: "Strategic Discovery",
    description: "Structured discovery to align workspace strategy with business goals, operational realities, and sustainability priorities.",
    highlights: ["Leadership alignment", "Site & stakeholder analysis", "Scope definition", "Budget & risk governance"],
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design & Validation",
    description: "Design development supported by realistic visualizations and technical validation to ensure feasibility before execution.",
    highlights: ["Space planning", "3D visualizations", "Material & system selection", "Approval coordination"],
  },
  {
    number: "03",
    icon: Hammer,
    title: "Controlled Execution",
    description: "Turnkey execution with disciplined project controls, coordinated trades, and continuous quality oversight.",
    highlights: ["Phased mobilization", "MEP coordination", "Quality & safety audits", "Statutory compliance"],
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Handover & Lifecycle Support",
    description: "Orderly handover with documentation, training, and post-occupancy support to protect long-term asset value.",
    highlights: ["Final inspections", "As-built documentation", "Warranty management", "Post-handover support"],
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-140px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.16, delayChildren: 0.3 },
    },
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="process" className="py-32 bg-gradient-to-b from-white to-emerald-50/30 overflow-hidden">
      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-24"
        >
          <span className="inline-flex items-center px-5 py-2.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold uppercase tracking-widest mb-6">
            <Leaf className="mr-2 h-4 w-4" />
            Enterprise Delivery Framework
          </span>

          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            A Disciplined Path
            <br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              From Strategy to Occupancy
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Our end-to-end process is designed to reduce risk, maintain schedule certainty, and deliver workspaces that perform long after handover.
          </p>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 relative"
        >
          {/* Refined Timeline Line */}
          <svg className="absolute top-28 left-0 w-full h-1 hidden lg:block pointer-events-none opacity-60">
            <motion.line
              x1="12%"
              x2="88%"
              y1="0"
              y2="0"
              stroke="#10b981"
              strokeWidth="4"
              strokeDasharray="12,10" // Softer, more elegant dash
              variants={{ hidden: { pathLength: 0 }, visible: { pathLength: 1 } }}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ duration: 1.8, ease: "easeInOut" }}
            />
          </svg>

          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={stepVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className="relative group"
            >
              <div className="bg-white rounded-3xl shadow-lg p-8 border border-gray-100 h-full flex flex-col hover:shadow-2xl hover:border-emerald-200 transition-all duration-500">
                {/* Number Badge with subtle glow on hover */}
                <div className="absolute -top-6 left-8 w-14 h-14 bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-xl group-hover:shadow-emerald-500/70 group-hover:ring-4 group-hover:ring-emerald-400/20 transition-all duration-500">
                  {step.number}
                </div>

                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-8 mt-4 group-hover:scale-110 transition-transform duration-300">
                  <step.icon className="text-emerald-700" size={32} />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>

                <p className="text-gray-600 mb-6 leading-relaxed flex-1">
                  {step.description}
                </p>

                <ul className="space-y-3">
                  {step.highlights.map((item, i) => (
                    <li key={i} className="flex items-start text-gray-700">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Final CTA with subtle pulse */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-28 text-center"
        >
          <div className="inline-block p-12 md:p-16 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200 max-w-5xl shadow-2xl">
            <p className="text-2xl md:text-3xl font-semibold text-gray-800 mb-10 max-w-4xl mx-auto leading-relaxed">
              Ready to deliver enterprise workspaces with predictable timelines, controlled execution, and long-term operational value?
            </p>

            <motion.button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              animate={isInView ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 2, repeat: 1, delay: 1 }}
              className="px-12 py-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xl font-bold rounded-xl shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Start a Strategic Conversation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;