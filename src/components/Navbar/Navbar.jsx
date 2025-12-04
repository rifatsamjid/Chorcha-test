import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    "Phones",
    "Outfit",
    "Laptop",
    "Furniture",
    "Smart Gadgets",
    "DIY",
    "Kitchen",
    "Smart TV",
    "Medicine",
    "Baby Products",
    "More+",
  ];

  return (
    <nav className=" max-w-7xl mx-auto z-50">
      <div className=" items-center px-6 py-4">

        <ul className="hidden  lg:flex justify-between gap-6 text-sm font-medium">
          {navItems.map((item, index) => (
            <li key={index} className="hover:text-blue-400 cursor-pointer transition">
              {item}
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="lg:hidden space-y-4 text-left ml-6">
          {navItems.map((item, index) => (
            <li
              key={index}
              className="hover:text-blue-400 cursor-pointer transition"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
