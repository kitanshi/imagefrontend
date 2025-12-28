import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="border border-gray-100 rounded-2xl overflow-hidden bg-white hover:shadow-2xl"
      >
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
        />

        <div className="p-5">
          <h3 className="font-serif text-lg mb-1">
            {product.title}
          </h3>

          <p className="text-gray-700 mb-4 font-medium">
            {product.price}
          </p>

          <button className="w-full border border-black text-black py-2 rounded-full hover:bg-black hover:text-white transition">
            View Product
          </button>
        </div>
      </motion.div>
    </Link>
  );
}

export default ProductCard;
