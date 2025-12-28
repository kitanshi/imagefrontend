import { useEffect, useState } from "react";
import { getProducts } from "../services/ProductService";
import ProductCard from "../components/ProductCard";
import PageWrapper from "../components/PageWrapper";

function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts().then(setProducts);
    }, []);

    return (
        <PageWrapper>
            <>
                {/* ================= HERO SECTION ================= */}
                <section className="bg-gray-50">
                    <div className="max-w-7xl mx-auto px-6 py-28 text-center">
                        <h1 className="text-5xl md:text-6xl font-serif mb-6 leading-tight">
                            Timeless Design.<br />Modern Expression.
                        </h1>

                        <p className="max-w-xl mx-auto text-gray-600 mb-10">
                            Curated prints, apparel, and lifestyle pieces crafted for modern elegance.
                        </p>

                        <button className="bg-black text-white px-10 py-3 rounded-full tracking-wide hover:bg-gray-900 transition">
                            Explore Collection
                        </button>
                    </div>
                </section>

                {/* ================= SOFT TRUST SECTION ================= */}
                <section className="bg-white">
                    <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-sm text-gray-600">

                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xl">🔒</span>
                            <span>Secure Checkout</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xl">✨</span>
                            <span>Premium Quality</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xl">🚚</span>
                            <span>Reliable Fulfillment</span>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <span className="text-xl">💬</span>
                            <span>Customer Support</span>
                        </div>

                    </div>
                </section>

                {/* ================= PRODUCTS SECTION ================= */}
                <section className="max-w-7xl mx-auto px-6 py-20">
                    <h2 className="text-3xl font-serif mb-14 text-center">
                        Featured Products
                    </h2>

                    <div className="grid md:grid-cols-3 gap-10">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </section>

                {/* ================= BRAND STORY ================= */}
                <section className="bg-gray-50">
                    <div className="max-w-7xl mx-auto px-6 py-24 text-center">
                        <h2 className="text-4xl font-serif mb-6">
                            Designed for Modern Living
                        </h2>

                        <p className="max-w-2xl mx-auto text-gray-600 mb-14">
                            Velmora blends thoughtful design, premium materials, and timeless aesthetics
                            to create pieces that feel personal, modern, and lasting.
                        </p>

                        <div className="grid md:grid-cols-3 gap-12 text-sm text-gray-600">
                            <div>
                                <h4 className="text-black mb-2">Curated Design</h4>
                                <p>Every piece is thoughtfully designed with modern elegance.</p>
                            </div>
                            <div>
                                <h4 className="text-black mb-2">Premium Quality</h4>
                                <p>High-quality materials chosen for comfort and durability.</p>
                            </div>
                            <div>
                                <h4 className="text-black mb-2">Made to Inspire</h4>
                                <p>Designed to elevate everyday living with subtle beauty.</p>
                            </div>
                        </div>
                    </div>
                </section>
            </>
        </PageWrapper>
    );
}

export default Home;
