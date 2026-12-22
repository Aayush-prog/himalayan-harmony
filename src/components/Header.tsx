import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, Menu, X, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  REGISTRATION_URL,
  REGISTRATION_OPEN_LABEL,
  REGISTRATION_SEATS_FULL,
  REGISTRATION_FULL_LABEL,
  isRegistrationOpen,
} from "@/config/registration";

// "Register Now" CTA. Before registration opens, or once seats fill up, it
// renders as a disabled, non-clickable button signalling why.
const RegisterCta = ({ full = false }: { full?: boolean }) => {
  if (isRegistrationOpen()) {
    return (
      <a
        href={REGISTRATION_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative group inline-block ${full ? "w-full" : ""}`}
      >
        <span className="absolute inset-0 bg-[#2a6bf2] transform -skew-x-12 translate-x-1.5 translate-y-1.5 border border-white/10"></span>
        <span className="relative block bg-[#ff8fa3] transform -skew-x-12 px-8 py-3 hover:-translate-y-0.5 transition-transform border border-white/10 text-center">
          <span className="block font-black italic uppercase text-[#0a193c] tracking-widest text-sm">
            Register Now
          </span>
        </span>
      </a>
    );
  }

  return (
    <div
      className={`relative inline-block ${full ? "w-full" : ""}`}
      aria-disabled="true"
      title={
        REGISTRATION_SEATS_FULL
          ? "Registration closed — all seats filled"
          : `Registration opens ${REGISTRATION_OPEN_LABEL}`
      }
    >
      <span className="absolute inset-0 bg-white/5 transform -skew-x-12 translate-x-1.5 translate-y-1.5 border border-white/10"></span>
      <span className="relative block bg-[#243b64] transform -skew-x-12 px-8 py-3 border border-white/10 cursor-not-allowed text-center">
        <span className="flex items-center justify-center gap-2 font-black italic uppercase text-gray-300 tracking-widest text-sm">
          <Lock size={14} />{" "}
          {REGISTRATION_SEATS_FULL
            ? REGISTRATION_FULL_LABEL
            : `Opens ${REGISTRATION_OPEN_LABEL}`}
        </span>
      </span>
    </div>
  );
};

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    {
      label: "Race Info",
      children: [
        { label: "The Race", path: "/race-info" },
        // { label: "Race Pack Pick Up", path: "/race-pack-pick-up" },
        { label: "Bag Drop", path: "/bag-drop" },
        { label: "Prizes", path: "/prizes" },
        // { label: "Transport", path: "/transport" },
        { label: "Rules & Regulations", path: "/rules-and-regulations" },
      ],
    },
    { label: "Registration", path: "/registration" },
    { label: "Volunteer", path: "/volunteer" },
    { label: "Sponsorship", path: "/sponsorship" },
    // { label: "News", path: "/news" },
    { label: "Results", path: "/results" },
  ];

  const toggleSubmenu = (label: string) => {
    if (activeSubmenu === label) {
      setActiveSubmenu(null);
    } else {
      setActiveSubmenu(label);
    }
  };

  return (
    <header className="h-20 md:h-24 w-full fixed top-0 left-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/10">
      <div className="w-full h-full flex items-center justify-between px-4 md:px-8 lg:px-16">
        {/* Logo - Left */}
        <div className="z-50 shrink-0 flex-1 flex flex-col gap-1">
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center gap-3 group"
          >
            <img
              src="/akivlogo.png"
              alt="AKIV Logo"
              className="h-9 md:h-11 w-auto object-contain group-hover:scale-105 transition-transform"
              style={{filter: "brightness(0) invert(1)"}}
            />
            <div className="flex flex-col">
              <span className="text-lg md:text-xl font-extrabold tracking-tighter italic text-white leading-tight">
                HIMALAYAN<span className="text-primary">HARMONY</span>
              </span>
            </div>
          </Link>
          {/* <div className="hidden lg:flex items-center gap-1.5">
            {[
              { src: "/sponsor1.jpeg", alt: "Escape Wanchai", href: "https://www.escapehk.com/" },
              { src: "/sponsor2.jpeg", alt: "Bar 109 Wanchai", href: "https://www.bar109.hk/" },
              { src: "/sponsor3.jpeg", alt: "Gurkha Force Security Limited", href: "https://www.gurkhahk.site/" },
              { src: "/sponsor4.jpeg", alt: "Migalpha", href: "https://www.migalpha.com/" },
              { src: "/sponsor5.jpeg", alt: "Sponsor 5", href: "https://www.facebook.com/profile.php?id=100085711218232" },
              { src: "/sponsor6.png", alt: "Nepal Intrepid Treks", href: "https://www.nepalintrepidtreks.com/" },
              { src: "/sponsor7.jpeg", alt: "Collabco", href: "https://www.collabco.io" },
              { src: "/brand1.jpeg", alt: "T8", href: "https://t8.run/" },
              { src: "/brand2.jpeg", alt: "Blue Mountain Sports", href: "https://bluemountainsports.hk/" },
              { src: "/brand3.jpeg", alt: "Spider Outdoor", href: "https://spideroutdoor.com/" },
            ].map((s, i) => (
              s.href ? (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="bg-white rounded-sm px-1.5 py-0.5 flex items-center h-4 opacity-50 hover:opacity-100 transition-opacity">
                  <img src={s.src} alt={s.alt} className="h-full w-auto object-contain max-w-12" />
                </a>
              ) : (
                <div key={i} className="bg-white rounded-sm px-1.5 py-0.5 flex items-center h-4 opacity-50">
                  <img src={s.src} alt={s.alt} className="h-full w-auto object-contain max-w-12" />
                </div>
              )
            ))}
          </div> */}
        </div>

        {/* Desktop Navigation - Centered */}
        {/* dark */}
        <nav className="hidden lg:flex flex-1 justify-center">
          <ul className="flex gap-8 items-center">
            {navItems.map((item) => (
              <li key={item.label} className="relative group">
                {item.children ? (
                  <div className="relative">
                    <button className="flex items-center gap-1 text-sm font-medium opacity-80 hover:opacity-100 hover:text-primary transition-all py-4 italic whitespace-nowrap">
                      {item.label}
                      <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                    </button>

                    {/* Dropdown Menu */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-56 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                      <div className="bg-background border border-white/10 overflow-hidden shadow-2xl p-2 skew-x-[-6deg]">
                        <div className="skew-x-[6deg]">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.path}
                              className="block px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors italic"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path!}
                    className={`text-sm font-medium transition-all relative group italic ${
                      location.pathname === item.path
                        ? "text-primary opacity-100"
                        : "opacity-80 hover:opacity-100 hover:text-primary"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                        location.pathname === item.path
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    ></span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Buttons - Right */}
        <div className="hidden md:flex items-center justify-end gap-8 shrink-0 flex-1">
          {/* <Link
            to="/login"
            className="text-sm font-black italic uppercase tracking-wider text-white hover:text-primary transition-colors"
          >
            Login
          </Link> */}
          <RegisterCta />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden z-50 p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden fixed top-16 left-0 w-full bg-background border-b border-white/10 overflow-hidden"
          >
            <nav className="container px-4 py-6 max-h-[80vh] overflow-y-auto">
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <li key={item.label}>
                    {item.children ? (
                      <div>
                        <button
                          onClick={() => toggleSubmenu(item.label)}
                          className="flex items-center justify-between w-full text-lg font-medium py-3 hover:text-primary transition-colors border-b border-white/5"
                        >
                          {item.label}
                          <ChevronDown
                            className={`w-5 h-5 transition-transform ${
                              activeSubmenu === item.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeSubmenu === item.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden bg-white/5 rounded-lg mt-1"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.path}
                                  className="block px-6 py-3 text-base text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                                  onClick={() => setIsMenuOpen(false)}
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={item.path!}
                        className="block text-lg font-medium py-3 hover:text-primary transition-colors border-b border-white/5"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 mt-8 pt-4">
                {/* <Link
                  to="/login"
                  className="btn btn-outline text-center w-full justify-center"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link> */}
                <RegisterCta full />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
