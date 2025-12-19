export default function Navbar() {
  return (
    <nav className="w-full fixed z-10 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Brand */}
        <div className="text-xl font-bold text-jaggery">
          Pongal Delights
        </div>

        {/* Links */}
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#products" className="hover:text-clay">
            Festival Sweets
          </a>
          <a href="#about" className="hover:text-clay">
            Our Story
          </a>
          <a href="#contact" className="hover:text-clay">
            Contact
          </a>
        </div>

        {/* CTA */}
        <a
          href="#products"
          className="bg-clay text-white px-3 py-2 rounded-md text-sm hover:opacity-90"
        >
          View Specials
        </a>
      </div>
    </nav>
  );
}
