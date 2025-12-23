"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const clients = [
  { name: "UNICHEM", alt: "Unichem Laboratories Client Logo", src: "/images/logos/color/unichem.png" },
  { name: "ORIX", alt: "ORIX India Client Logo", src: "/images/logos/color/orix.png" },
  { name: "Crescon Projects", alt: "Crescon Projects Client Logo", src: "/images/logos/color/crescon.png" },
  { name: "Parle Agro", alt: "Parle Agro Client Logo", src: "/images/logos/color/parle-agro.png" },
  { name: "CAMS", alt: "Computer Age Management Services Client Logo", src: "/images/logos/color/cams.png" },
  { name: "Ladera Technology", alt: "Ladera Technology Client Logo", src: "/images/logos/color/ladera.png" },
  { name: "POSCO", alt: "POSCO India Client Logo", src: "/images/logos/color/posco.png" },
  { name: "HP Valves", alt: "HP Valves Client Logo", src: "/images/logos/color/hp-valves.png" },
  { name: "Inspirisys", alt: "Inspirisys Solutions Limited Client Logo", src: "/images/logos/color/inspirisys.png" },
  { name: "Siemon", alt: "Siemon Company Client Logo", src: "/images/logos/color/siemon.png" },
  {
    name: "Vummidi Bangaru Kannan and Son",
    alt: "Vummidi Bangaru Kannan and Son Jewellery Client Logo",
    src: "/images/logos/color/vbks.png",
  },
];

export default function OurClients() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section
      id="clients"
      className="relative py-16 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(16,185,129,0.2),transparent_60%),radial-gradient(circle_at_80%_20%,rgba(13,148,136,0.2),transparent_60%)] pointer-events-none" />

      {/* Heading */}
      <header className="relative z-10 text-center mb-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm md:text-base uppercase tracking-widest text-emerald-400 font-bold"
        >
          Trusted by India’s Leading Enterprises
        </motion.p>
      </header>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-32 bg-gradient-to-r from-slate-950 to-transparent z-20" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-32 bg-gradient-to-l from-slate-950 to-transparent z-20" />

      {/* Arrows */}
      <button
        aria-label="Scroll left"
        onClick={() =>
          document.getElementById("client-track")?.scrollBy({ left: -600, behavior: "smooth" })
        }
        className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-400/50 hover:scale-110 transition-all duration-300 shadow-2xl"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-emerald-300" />
      </button>

      <button
        aria-label="Scroll right"
        onClick={() =>
          document.getElementById("client-track")?.scrollBy({ left: 600, behavior: "smooth" })
        }
        className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-emerald-500/20 hover:border-emerald-400/50 hover:scale-110 transition-all duration-300 shadow-2xl"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-emerald-300" />
      </button>

      {/* Track */}
      <div
        id="client-track"
        className="relative z-10 overflow-x-auto scrollbar-hide px-4 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ overscrollBehaviorX: "contain", scrollBehavior: "smooth" }}
      >
        <motion.div
          className="flex items-center gap-16 md:gap-24 py-8"
          animate={{ x: isHovered ? 0 : ["0%", "-100%"] }}
          transition={{
            x: {
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {/* Triple duplication for perfect infinite loop */}
          {[...clients, ...clients, ...clients].map((client, index) => (
            <motion.div
              key={`${client.name}-${index}`}
              className="flex-shrink-0 flex flex-col items-center gap-4 group"
              whileHover={{ scale: 1.18 }}
              transition={{ duration: 0.5 }}
            >
              <div className="p-5 md:p-7 rounded-3xl bg-white/8 backdrop-blur-xl border border-white/10 group-hover:border-emerald-400/70 group-hover:bg-white/15 transition-all duration-700 shadow-2xl group-hover:shadow-emerald-500/40">
                <img
                  src={client.src}
                  alt={client.alt}
                  className="h-14 md:h-20 w-auto max-w-[200px] object-contain filter brightness-95 group-hover:brightness-125 group-hover:drop-shadow-2xl transition-all duration-500"
                  loading="lazy"
                />
              </div>
              <p className="text-gray-200 text-sm md:text-base font-semibold tracking-wide opacity-90 group-hover:opacity-100 transition-opacity">
                {client.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center mt-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-gray-400 text-sm md:text-base"
        >
          Delivering world-class workspace solutions for industry leaders across India
        </motion.p>
      </footer>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
}
