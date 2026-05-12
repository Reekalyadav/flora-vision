import { useState } from "react";
import { images } from "@/assets/assets";

const navLinks = [
  { id: 1, label: "Home", path: "#home" },
  { id: 2, label: "Plants", path: "#plants", hasArrow: true },
  { id: 3, label: "More", path: "#more" },
  { id: 4, label: "Contact", path: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6">
        
        {/* Logo */}
        <div className="flex cursor-pointer items-center gap-2">
          <img
            src={images.logo}
            alt="FloraVision logo"
            className="w-6"
          />

          <h2 className="text-lg font-semibold text-white">
            FloraVision.
          </h2>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 font-navbar text-sm text-white">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a
                  href={item.path}
                  className="flex items-center gap-2 transition hover:text-green-300"
                >
                  {item.label}

                  {item.hasArrow && (
                    <span className="mt-1 text-[10px] rotate-90">
                      ▶
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-5">
          <button aria-label="Search">
            <img
              src={images.searchIcon}
              alt="Search icon"
              className="w-4 cursor-pointer"
            />
          </button>

          <button aria-label="Cart">
            <img
              src={images.bagIcon}
              alt="Shopping cart"
              className="w-4 cursor-pointer"
            />
          </button>

          {/* Mobile Menu Button */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1 cursor-pointer"
          >
            <span className="h-0.5 w-5 rounded-full bg-white transition"></span>
            <span className="h-0.5 w-3 rounded-full bg-white transition"></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-black/30 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-5 px-6 py-6 text-sm text-white">
            {navLinks.map((item) => (
              <li key={item.id}>
                <a href={item.path}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;