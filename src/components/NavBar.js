import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white relative">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Brand */}
        <Link to="/" className="text-2xl font-serif tracking-widest">
          Velmora
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm tracking-wide">
          <Link to="/" className="hover:text-gray-600">Home</Link>
          <Link to="/" className="hover:text-gray-600">Shop</Link>
          <Link to="/" className="hover:text-gray-600">About</Link>
          <Link to="/" className="hover:text-gray-600">Contact</Link>
        </div>

        {/* Desktop CTA */}
        <button className="hidden md:block border px-5 py-2 text-sm rounded-full hover:bg-black hover:text-white transition">
          Secure Checkout
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-6 space-y-4 text-sm">
          <Link to="/" onClick={() => setOpen(false)} className="block">Home</Link>
          <Link to="/" onClick={() => setOpen(false)} className="block">Shop</Link>
          <Link to="/" onClick={() => setOpen(false)} className="block">About</Link>
          <Link to="/" onClick={() => setOpen(false)} className="block">Contact</Link>

          <button className="mt-4 w-full border border-black py-2 rounded-full">
            Secure Checkout
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
