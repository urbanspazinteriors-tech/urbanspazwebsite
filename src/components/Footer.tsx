import { motion, Variants } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const footerLinks = {
    company: [
      { label: "About Us", href: "#about" },
      { label: "Why Choose Us", href: "#why-choose-us" },
      { label: "Our Process", href: "#process" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Our Clients", href: "#clients" },
      { label: "Contact", href: "#contact" },
    ],
    services: [
      { label: "Corporate Interiors", href: "#services" },
      { label: "Space Planning", href: "#services" },
      { label: "Turnkey Execution", href: "#services" },
      { label: "3D Visualization", href: "#services" },
    ],
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  const bottomVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
        delay: 0.6,
      },
    },
  };

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvZz48L3N2Zz4=')] opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="space-y-4">
            <motion.h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              UrbanSpaz Interiors
            </motion.h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Enterprise-focused interior architecture and turnkey workspace
              delivery, serving organizations across Chennai and South India.
            </p>
            <div className="flex space-x-4">
              <a className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-all">
                <Linkedin size={16} />
              </a>
              <a className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-all">
                <Facebook size={16} />
              </a>
              <a className="w-9 h-9 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-all">
                <Instagram size={16} />
              </a>
            </div>
          </motion.div>

          {/* Company */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-3">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-300 text-sm hover:text-emerald-400 transition-all hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-3">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-300 text-sm hover:text-emerald-400 transition-all hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold mb-4">
              Contact Information
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-emerald-400 mt-0.5" size={18} />
                <div className="text-gray-300 text-sm">
                  <div>No. 11/63, First Floor</div>
                  <div>West Mada Street</div>
                  <div>Maduravoyal, Chennai – 600095</div>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="text-emerald-400 mt-0.5" size={18} />
                <div className="text-gray-300 text-sm space-y-1">
                  <a href="tel:+917338752637" className="hover:text-emerald-400 block">
                    +91 7338752637
                  </a>
                  <a href="tel:+917708186117" className="hover:text-emerald-400 block">
                    +91 7708186117
                  </a>
                </div>
              </li>

              {/* ✅ EMAILS — ONLY FIX */}
              <li className="flex items-start gap-3">
                <Mail className="text-emerald-400 mt-0.5" size={18} />
                <div className="text-gray-300 text-sm space-y-1">
                  <a
                    href="mailto:sales@urbanspaz.com"
                    className="hover:text-emerald-400 block transition-colors"
                  >
                    sales@urbanspaz.com
                  </a>
                  <a
                    href="mailto:operations@urbanspaz.com"
                    className="hover:text-emerald-400 block transition-colors"
                  >
                    operations@urbanspaz.com
                  </a>
                </div>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          variants={bottomVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="pt-6 border-t border-white/10 text-sm text-gray-400 flex justify-between"
        >
          <p>© {currentYear} UrbanSpaz Interiors. All rights reserved.</p>
          <p className="italic">Crafted for modern enterprise workspaces</p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
