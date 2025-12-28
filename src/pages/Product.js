import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/ProductService";
import PageWrapper from "../components/PageWrapper";


function Product() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        getProductById(id).then(setProduct);
    }, [id]);

    if (!product) {
        return <div className="p-10 text-center">Loading...</div>;
    }

    return (
        <PageWrapper>
            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

                {/* Image */}
                <div>
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full rounded-xl"
                    />
                </div>

                {/* Details */}
                <div>
                    <h1 className="text-4xl font-serif mb-4">
                        {product.title}
                    </h1>

                    <p className="text-2xl text-gray-800 mb-6 font-medium">
                        {product.price}
                    </p>


                    <p className="text-gray-600 mb-8">
                        {product.description}
                    </p>

                    <button
                        onClick={() => window.open(product.etsyUrl, "_blank")}
                        className="bg-black text-white px-10 py-3 rounded-full tracking-wide hover:bg-gray-900 transition"
                    >
                        Secure Checkout
                    </button>


                </div>

            </div>
        </PageWrapper>
    );
}

export default Product;
