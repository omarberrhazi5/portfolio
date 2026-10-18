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

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-10 text-gray-800">
          Contact Me
        </h2>

        <form
          className="bg-gray-50 shadow-lg rounded-2xl p-8 space-y-6"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Name"
              className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea
            rows="5"
            placeholder="Message"
            className="border border-gray-300 rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
          >
            Send Message
          </button>
        </form>

        <div className="mt-10 text-gray-600">
          <a href="https://wa.me/212679622139" target="_blank" rel="noopener noreferrer" className="block hover:text-blue-600">06 79 62 21 39</a>
          <a href={`mailto:${contactEmail}`} className="block hover:text-blue-600">{contactEmail}</a>
          <p>Morocco</p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.name}
              className="w-11 h-11 rounded-xl bg-gray-900 text-white flex items-center justify-center hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300"
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
