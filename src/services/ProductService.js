import products from "../data/products";

// Later this will fetch from backend
export const getProducts = async () => {
  return products;
};

export const getProductById = async (id) => {
  return products.find((p) => p.id === parseInt(id));
};
