import React from "react";
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const contactEmail = "omarberrhazi5@gmail.com";

const socialLinks = [
  { name: "WhatsApp", href: "https://wa.me/212679622139", icon: <FaWhatsapp /> },
  { name: "Facebook", href: "https://www.facebook.com/omar.ber.562", icon: <FaFacebookF /> },
  { name: "TikTok", href: "https://www.tiktok.com/@dev_symphony?_r=1&_t=ZS-99t5tKwJSvC", icon: <FaTiktok /> },
  { name: "Instagram", href: "https://www.instagram.com/omar__ber?stkn=N3R6bXQwdTZpczJv", icon: <FaInstagram /> },
  { name: "Gmail", href: `mailto:${contactEmail}`, icon: <MdEmail /> },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-xl font-bold text-white">Omar BERRHAZI</h3>
          <p className="text-gray-400">Full Stack Web Developer</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xl">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-cyan-300 hover:border-cyan-400/40 hover:-translate-y-1 transition-all duration-300"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="text-center text-gray-500 mt-8 border-t border-gray-700 pt-6">
        (c) {new Date().getFullYear()} Omar BERRHAZI. All rights reserved.
      </div>
    </footer>
  );
}
