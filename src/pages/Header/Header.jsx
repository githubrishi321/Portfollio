import { useState, useEffect, useCallback, useRef } from "react";
import {
  FaHome,
  FaLaptopCode,
  FaBriefcase,
  FaGraduationCap,
  FaCode,
  FaEnvelope,
  FaBars,
} from "react-icons/fa";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

const navLinks = [
  { id: "home", icon: FaHome, text: "Home", path: "/" },
  { id: "skills", icon: FaCode, text: "Skills", path: "/skills" },
  {
    id: "experience",
    icon: FaBriefcase,
    text: "Experience",
    path: "/experience",
  },
  {
    id: "education",
    icon: FaGraduationCap,
    text: "Education",
    path: "/education",
  },
  { id: "projects", icon: FaLaptopCode, text: "Projects", path: "/projects" },
  { id: "contact", icon: FaEnvelope, text: "Contact", path: "/contact" },
];

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeLink, setActiveLink] = useState(() => {
    const path = location.pathname.substring(1) || "home";
    return path;
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    setMounted(true);
    lastScrollYRef.current = window.scrollY || 0;
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveLink(location.pathname.substring(1) || "home");
    }

    let rafId = null;
    const updateOnScroll = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY || document.documentElement.scrollTop);
      const delta = currentY - lastScrollYRef.current;
      setIsScrolled(currentY > 36);

      // Show near top or when scrolling up; hide smoothly when scrolling down
      if (currentY <= 60 || isMenuOpen) {
        setIsNavVisible(true);
      } else if (Math.abs(delta) >= 6) {
        setIsNavVisible(delta < 0);
      }
      lastScrollYRef.current = currentY;

      if (location.pathname !== "/") return;

      const targetY = window.innerHeight * 0.35;
      let currentId = "home";
      for (const { id } of navLinks) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= targetY) {
          currentId = id;
        }
      }
      setActiveLink(currentId);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [location.pathname, isMenuOpen]);

  const handleNavClick = useCallback(
    (e, id, path) => {
      setIsMenuOpen(false);
      if (location.pathname === "/") {
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          setActiveLink(id);
          scrollTo(el);
          return;
        }
      }

      if (path === "/") {
        e.preventDefault();
        navigate("/");
        scrollTo(0, { immediate: true });
      } else {
        setActiveLink(id);
      }
    },
    [location.pathname, navigate, scrollTo]
  );

  const isDark = mounted && theme === "dark";
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-card/95 backdrop-blur-md border-b border-border md:border-b-0 md:bg-transparent md:backdrop-blur-none transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none ${
        isNavVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <div className={`transition-[margin] duration-300 ${isScrolled ? "md:mt-3" : "md:mt-4"} md:mx-auto w-full md:w-fit`}>
        <div
          className={`md:rounded-full md:border md:border-border transition-shadow duration-300 ${
            isScrolled
              ? "md:shadow-xl md:shadow-[#16231C]/[0.1] dark:md:shadow-black/55"
              : "md:shadow-lg md:shadow-[#16231C]/[0.06] dark:md:shadow-black/40"
          }`}
        >
          <nav
            className={`md:rounded-full transition-all duration-300 ${
              isScrolled ? "bg-card/95 backdrop-blur-xl px-4 md:px-4 py-2" : "bg-card/90 backdrop-blur-md px-4 md:px-5 py-2.5"
            }`}
          >
            {/* Mobile Menu Bar */}
            <div className="flex justify-between items-center md:hidden px-2">
              <Link
                to="/"
                onClick={(e) => handleNavClick(e, "home", "/")}
                className="text-foreground font-heading font-bold text-lg tracking-wide"
              >
                <span className="text-primary">RC</span> · Portfolio
              </Link>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                  className="p-2 rounded-full border border-border bg-secondary text-foreground hover:border-primary/40 transition-colors cursor-pointer"
                >
                  {isDark ? <Sun className="w-4 h-4 text-gold" /> : <Moon className="w-4 h-4 text-primary" />}
                </button>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-foreground p-2"
                  aria-label="Toggle menu"
                >
                  <FaBars />
                </button>
              </div>
            </div>

            {/* Navigation Links + Desktop Theme Toggle */}
            <div className={`${isMenuOpen ? "block" : "hidden"} md:block`}>
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1 lg:gap-2 py-4 md:py-0">
                {navLinks.map(({ id, icon: Icon, text, path }) => (
                  <Link
                    key={id}
                    to={path}
                    onClick={(e) => handleNavClick(e, id, path)}
                    className={`px-3.5 py-2 md:py-1.5 rounded-lg md:rounded-full text-sm font-medium
                      transition-all duration-200 flex items-center gap-2 whitespace-nowrap
                      ${activeLink === id
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                      }
                    `}
                  >
                    <Icon className="text-sm shrink-0" />
                    <span className="inline">{text}</span>
                  </Link>
                ))}

                <div className="hidden md:flex items-center pl-1.5 ml-1 border-l border-border">
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                    className="p-2 rounded-full bg-secondary hover:bg-primary/10 text-foreground border border-border hover:border-primary/40 transition-colors cursor-pointer"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4 text-gold" />
                    ) : (
                      <Moon className="w-4 h-4 text-primary" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
