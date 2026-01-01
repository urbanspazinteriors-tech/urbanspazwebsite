import { motion, useInView, Variants } from "framer-motion";
import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";

// EmailJS config (unchanged - all functionality preserved)
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'Npdf5oODLm8w7ym6O';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_be8sfvr';
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_t67dqjq';

const ease = [0.215, 0.61, 0.355, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};

const formFieldVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-120px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    enquiryType: "",
    timeline: "",
    budgetRange: "",
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        from_phone: formData.phone,
        company: formData.company,
        enquiry_type: formData.enquiryType,
        timeline: formData.timeline,
        budget_range: formData.budgetRange,
        message: formData.message,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams as any,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitStatus('success');
      setFormData({
        name: "", email: "", phone: "", company: "", message: "",
        enquiryType: "", timeline: "", budgetRange: "",
      });
    } catch (error) {
      console.error('EmailJS error:', error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="py-28 bg-gradient-to-b from-white via-gray-50 to-gray-100 relative overflow-hidden"
    >
      {/* Subtle background pattern for premium depth (same as footer) */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20 pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-emerald-600 font-semibold text-sm uppercase tracking-wider"
          >
            Contact
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8, ease }}
            className="text-4xl md:text-5xl font-bold text-gray-900 mt-4 mb-4"
          >
            Start a Strategic Conversation
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8, ease }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Share a few details about your workspace requirement and the team will
            respond with a clear next step, not generic sales talk.
          </motion.p>
        </motion.div>

        {/* Enhanced Contact Info Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8 mb-24"
        >
          {/* Address Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="p-8 bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <MapPin className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-5">Office Address</h3>
            <div className="text-gray-700 text-base leading-relaxed space-y-1.5 mb-6">
              <div>No. 11/63, First Floor</div>
              <div>West Mada Street</div>
              <div>Maduravoyal, Chennai – 600095</div>
            </div>
            <p className="text-sm text-gray-500 flex items-center">
              Near Maduravoyal Erikarai Bus Stop
            </p>
          </motion.div>

          {/* Phone Card */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="p-8 bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <Phone className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-5">Phone</h3>
            <div className="space-y-3 mb-6">
              <a href="tel:+917338752637" className="block text-gray-700 text-base hover:text-emerald-600 font-medium transition-colors">
                +91 7338752637
              </a>
              <a href="tel:+917708186117" className="block text-gray-700 text-base hover:text-emerald-600 font-medium transition-colors">
                +91 7708186117
              </a>
            </div>
            <p className="text-sm text-gray-500">Mon – Sat | 9:00 AM – 6:00 PM</p>
          </motion.div>

          {/* Email Card - FIXED: Separate clickable emails */}
          <motion.div
            variants={cardVariants}
            whileHover={{ y: -10, scale: 1.02 }}
            className="p-8 bg-white rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center mb-6 shadow-md">
              <Mail className="text-white" size={26} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-5">Email</h3>
            <div className="space-y-3 mb-6">
              <a
                href="mailto:sales@urbanspaz.com"
                className="block text-lg font-semibold text-emerald-600 hover:text-teal-600 transition-colors"
              >
                sales@urbanspaz.com
              </a>
              <a
                href="mailto:operations@urbanspaz.com"
                className="block text-lg font-semibold text-emerald-600 hover:text-teal-600 transition-colors"
              >
                operations@urbanspaz.com
              </a>
            </div>
            <p className="text-sm text-gray-500">Response within 24 business hours</p>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Refined for premium feel */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-12"
          >
            <motion.div>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">
                How We Can Help
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                From new office setups to large-scale turnkey interiors, we partner
                with enterprises to deliver functional, compliant, and future-ready
                workspaces – without surprises on timelines or scope.
              </p>
            </motion.div>

            {/* WhatsApp CTA - More premium */}
            <motion.div className="p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl border border-emerald-200 shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <MessageSquare className="mr-3 text-emerald-600" size={24} />
                WhatsApp for Quick Coordination
              </h4>
              <p className="text-gray-700 mb-6 leading-relaxed">
                Ideal for site coordination, meeting scheduling, and quick clarifications. 
                For formal proposals and structured discussions, share your details via the form.
              </p>
              <a
                href="https://wa.me/917338752637"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-bold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <MessageSquare className="mr-3" size={20} />
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Checklist - Enhanced icons */}
            <motion.div className="space-y-5">
              {[
                "Initial consultation and site review",
                "Detailed proposal with scope clarity",
                "Transparent pricing and timelines",
              ].map((item, index) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="flex items-start group"
                >
                  <div className="w-9 h-9 bg-emerald-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0 group-hover:bg-emerald-600 transition-colors duration-300">
                    <ShieldCheck className="text-emerald-600 group-hover:text-white transition-colors duration-300" size={20} />
                  </div>
                  <p className="text-gray-700 pt-1.5 text-base">{item}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Form - Polished with more space & shadow */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <form
              onSubmit={handleSubmit}
              className="p-10 bg-white rounded-3xl shadow-2xl border border-gray-100"
            >
              <motion.div
                variants={formFieldVariants}
                className="space-y-2 mb-6"
              >
                <h4 className="text-2xl font-bold text-gray-900">
                  Tell us about your project
                </h4>
                <p className="text-sm text-gray-500">
                  A few key details help the team respond with the right person and
                  a realistic next step.
                </p>
              </motion.div>

              {/* Success/Error messages (unchanged) */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 bg-green-50 border border-green-200 rounded-xl mb-6"
                >
                  <p className="text-green-800 font-medium">
                    Thank you! Your enquiry has been sent successfully. We'll respond within 1 business day.
                  </p>
                </motion.div>
              )}
              
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-5 bg-red-50 border border-red-200 rounded-xl mb-6"
                >
                  <p className="text-red-800 font-medium">
                    Oops! Something went wrong. Please try again or email us directly.
                  </p>
                </motion.div>
              )}

              {/* All form fields remain 100% unchanged (functionality preserved) */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="space-y-6"
              >
                {[
                  { label: "Full Name", name: "name", type: "text", required: true },
                  { label: "Work Email", name: "email", type: "email", required: true },
                  { label: "Phone", name: "phone", type: "tel", required: true },
                  { label: "Company Name", name: "company", type: "text", required: false },
                ].map((field) => (
                  <motion.div key={field.name} variants={formFieldVariants}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                    <input
                      type={field.type}
                      name={field.name}
                      value={(formData as any)[field.name]}
                      onChange={handleChange}
                      required={field.required}
                      disabled={isLoading}
                      className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none text-base transition-all disabled:bg-gray-50"
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Dropdowns row */}
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="grid md:grid-cols-3 gap-6 mt-6"
              >
                {[
                  {
                    label: "Type of Enquiry",
                    name: "enquiryType",
                    required: true,
                    options: [
                      { value: "", label: "Select" },
                      { value: "new-office", label: "New office fit-out" },
                      { value: "renovation", label: "Renovation / refresh" },
                      { value: "design-only", label: "Design only" },
                      { value: "execution-only", label: "Execution only" },
                      { value: "other", label: "Other" },
                    ],
                  },
                  {
                    label: "Tentative Timeline",
                    name: "timeline",
                    required: false,
                    options: [
                      { value: "", label: "Select" },
                      { value: "0-3", label: "0 – 3 months" },
                      { value: "3-6", label: "3 – 6 months" },
                      { value: "6-12", label: "6 – 12 months" },
                      { value: "12+", label: "12+ months" },
                    ],
                  },
                  {
                    label: "Approx. Budget Range",
                    name: "budgetRange",
                    required: false,
                    options: [
                      { value: "", label: "Select" },
                      { value: "25-50", label: "₹25L – ₹50L" },
                      { value: "50-100", label: "₹50L – ₹1Cr" },
                      { value: "100-300", label: "₹1Cr – ₹3Cr" },
                      { value: "300+", label: "₹3Cr+" },
                    ],
                  },
                ].map((field) => (
                  <motion.div key={field.name} variants={formFieldVariants}>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                    <select
                      name={field.name}
                      value={(formData as any)[field.name]}
                      onChange={handleChange}
                      required={field.required}
                      disabled={isLoading}
                      className="w-full px-5 py-4 border border-gray-300 rounded-xl bg-white text-base focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none disabled:bg-gray-50"
                    >
                      {field.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                ))}
              </motion.div>

              {/* Message field */}
              <motion.div variants={formFieldVariants} className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Project Details<span className="text-red-500 ml-0.5">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  disabled={isLoading}
                  className="w-full px-5 py-4 border border-gray-300 rounded-xl focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none text-base disabled:bg-gray-50"
                  placeholder="Location, approximate area (sq.ft), scope of work, any key expectations on timeline or specifications."
                />
              </motion.div>

              {/* Submit button */}
              <motion.button
                type="submit"
                disabled={isLoading || submitStatus === 'success'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full mt-8 px-8 py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-bold text-xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin mr-3" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-3" size={22} />
                    {submitStatus === 'success' ? 'Sent Successfully!' : 'Submit Enquiry'}
                  </>
                )}
              </motion.button>

              {/* Footer notes */}
              <div className="mt-6 text-center space-y-2">
                <p className="text-sm text-gray-500">
                  Typical response time: within 1 business day. All project discussions are treated as confidential.
                </p>
                <p className="text-sm text-gray-400">
                  Prefer email? Write to{" "}
                  <a href="mailto:sales@urbanspaz.com" className="font-medium text-emerald-600 hover:underline">
                    sales@urbanspaz.com
                  </a>{" "}
                  with your project details.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;