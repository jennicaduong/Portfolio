import React, { useState } from "react";
import logo from "../assets/images/logo.png";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();

    // Smooth scroll to the section
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80; // adjust for fixed navbar height
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }

    // Close the mobile menu
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#FDF6EF] z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center space-x-3">
          <img src={logo} alt="Jennica logo" className="h-8 w-auto" />
        </a>

        {/* Desktop links */}
        <nav className="hidden md:flex space-x-6">
          {["about", "projects", "work experience", "contact"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleLinkClick(e, id)}
              className={`px-3 py-1 text-gray-700 hover:underline ${
                id === "contact"
                  ? "border-2 border-gray-700 rounded-full bg-red-400 hover:bg-slate-200 transition-colors"
                  : ""
              }`}
            >
              {id === "projects" ? "my projects" : id}
            </a>
          ))}
        </nav>

        {/* Mobile: contact + burger on the right */}
        <div className="md:hidden flex items-center">
          {/* contact pill */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, "contact")}
            className="inline-flex items-center justify-center h-9 px-3 border-2 border-gray-700 rounded-full text-gray-700 bg-red-400 hover:bg-slate-200 transition-colors mr-2 leading-none"
          >
            contact
          </a>

          {/* burger button */}
          <button
            aria-label="Toggle menu"
            className="h-9 w-9 flex items-center justify-center rounded-md"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        className={`md:hidden bg-[#FDF6EF] overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-60" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-4 py-4 space-y-3 text-center">
          {["about", "projects", "work experience"].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => handleLinkClick(e, id)}
              className="hover:underline text-gray-700"
            >
              {id === "projects" ? "my projects" : id}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
