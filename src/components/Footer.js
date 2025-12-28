function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10 text-sm text-gray-600">

        {/* Brand */}
        <div>
          <h3 className="font-serif text-xl text-black mb-4">Velmora</h3>
          <p>
            Curated prints, apparel, and lifestyle pieces designed for modern
            elegance and timeless expression.
          </p>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-black mb-4">Shop</h4>
          <ul className="space-y-2">
            <li>All Products</li>
            <li>Featured</li>
            <li>New Arrivals</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-black mb-4">Support</h4>
          <ul className="space-y-2">
            <li>Contact Us</li>
            <li>Shipping Policy</li>
            <li>Returns & Refunds</li>
          </ul>
        </div>

        {/* Trust */}
        <div>
          <h4 className="text-black mb-4">Secure & Trusted</h4>
          <ul className="space-y-2">
            <li>✔ Secure Checkout</li>
            <li>✔ Quality Assured</li>
            <li>✔ Reliable Fulfillment</li>
          </ul>
        </div>

      </div>

      <div className="text-center text-xs text-gray-500 pb-6">
        © {new Date().getFullYear()} Velmora. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
