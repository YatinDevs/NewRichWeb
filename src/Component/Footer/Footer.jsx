import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from "lucide-react";
import { logo } from "../../assets";

const Footer = () => {
  const quickLinks = [
    { label: "About Us", path: "/about" },
    { label: "Career", path: "/resources/career" },
    { label: "Blogs", path: "/resources/blog" },
    { label: "Contact", path: "/contact" },
  ];

  const services = [
    { label: "Customer Support", path: "/customer-support" },
    { label: "How to guide", path: "/resources/how-to-guide" },
    { label: "Terms & Conditions", path: "/terms-conditions" },
    { label: "Privacy Policy", path: "/privacy-policy" },
  ];

  const socialLinks = [
    {
      icon: <Facebook size={18} />,
      label: "Facebook",
      url: "https://www.facebook.com/richsystemsolutionspvtltd",
    },
    {
      icon: <Instagram size={18} />,
      label: "Instagram",
      url: "https://www.instagram.com/richsol_nsk",
    },
    {
      icon: <Linkedin size={18} />,
      label: "Linkedin",
      url: "https://www.linkedin.com/company/rich-system-solutions-pvt-ltd-2024",
    },
    {
      icon: <Youtube size={18} />,
      label: "YouTube",
      url: "https://www.youtube.com/@RICHSystemSolutions/videos",
    },
  ];

  return (
    <footer className="rounded-tl-4xl bg-gradient-to-b from-[#021b44] to-[#085692] text-white pt-12 pb-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        {/* Company Info */}
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="mb-6 flex items-center">
            <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-32 lg:h-32">
              <img
                src={logo}
                alt="Rich System Solutions Logo"
                className="object-contain w-full h-full"
              />
            </div>
          </div>
          <p className="text-white mb-6 leading-relaxed text-sm sm:text-base">
            Rich System Solutions is a leading provider of Bulk SMS services &
            Marketing SMS services in India. Rich system solutions has been
            providing SMS based services for over 16 years.
          </p>
          <div className="flex flex-wrap gap-3 mb-6">
            {socialLinks.map(({ icon, label, url }, index) => (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#3676a3] hover:bg-[#83c5f5] p-2 rounded-full text-white transition-colors duration-300"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 lg:mb-6 text-white border-b border-teal-600 pb-2">
            Quick Links
          </h3>
          <ul className="space-y-2 lg:space-y-3">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.path}
                  className="text-white hover:text-[#0bc0df] transition-colors duration-300 text-left flex items-center group text-sm lg:text-base"
                >
                  <span className="w-2 h-2 bg-white rounded-full mr-3 group-hover:bg-[#0bc0df] transition-colors duration-300"></span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-lg font-semibold mb-4 lg:mb-6 text-white border-b border-teal-600 pb-2">
            Help
          </h3>
          <ul className="space-y-2 lg:space-y-3">
            {services.map((service, index) => (
              <li key={index}>
                <Link
                  to={service.path}
                  className="text-white hover:text-[#0bc0df] transition-colors duration-300 text-left flex items-center group text-sm lg:text-base"
                >
                  <span className="w-2 h-2 bg-white rounded-full mr-3 group-hover:bg-[#0bc0df] transition-colors duration-300"></span>
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="text-lg font-semibold mb-4 lg:mb-6 text-white border-b border-teal-600 pb-2">
            Contact Info
          </h3>
          <ul className="space-y-3 lg:space-y-4 text-white pt-2 lg:pt-4">
            <li className="flex items-start gap-3">
              <MapPin size={18} className="text-white mt-1 flex-shrink-0" />
              <span className="text-sm lg:text-base">
                4th Floor, Akravi Disha, 401, opposite Hotel City Pride,
                Tilakwadi, Nashik, Maharashtra 422002
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-white" />
              <a
                href="tel:+919595902006"
                className="hover:text-white transition-colors duration-300 font-medium text-sm lg:text-base"
              >
                +91 95959 02006
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-white" />
              <a
                href="tel:+919595902003"
                className="hover:text-white transition-colors duration-300 font-medium text-sm lg:text-base"
              >
                +91 95959 02003
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-white" />
              <a
                href="mailto:support@richsol.com"
                className="hover:text-white transition-colors duration-300 text-sm lg:text-base"
              >
                support@richsol.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={18} className="text-white" />
              <div className="text-sm lg:text-base">
                <p>Mon-Sat: 09:30 AM - 6:30 PM</p>
                <p className="text-teal-300">Sunday: Closed</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto mt-8 lg:mt-12 text-center text-xs sm:text-sm text-teal-300 border-t border-teal-700 pt-6">
        <p className="mb-2">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">
            Rich System Solutions Pvt Ltd
          </span>
          . All Rights Reserved.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3">
          <Link
            to="/privacy-policy"
            className="hover:text-amber-400 transition-colors duration-300 text-xs sm:text-sm"
          >
            Privacy Policy
          </Link>
          <span className="text-teal-600 hidden sm:inline">•</span>
          <Link
            to="/terms-and-service"
            className="hover:text-amber-400 transition-colors duration-300 text-xs sm:text-sm"
          >
            Terms of Service
          </Link>
          <span className="text-teal-600 hidden sm:inline">•</span>
          <Link
            to="/sitemap"
            className="hover:text-amber-400 transition-colors duration-300 text-xs sm:text-sm"
          >
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
