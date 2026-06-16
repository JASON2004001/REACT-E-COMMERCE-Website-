import { useState, useEffect } from "react";
import Card from "./Cards";
import productImg from "./product.png";   

const ProductsPage = () => {
  const [products, setProducts] = useState([]);
  const api = "https://dummyjson.com/products";

  useEffect(() => {
    async function APICall() {
      try {
        const data = await fetch(api);
        const response = await data.json();
        setProducts(response.products);
      } catch (error) {
        console.error(error);
      }
    }
    APICall();
  }, []);

  return (
    <div className="my-10 px-6">
      <img
        src={productImg}  
        alt="Ecommerce Accessibility Guide"
        className="w-full h-64 object-cover mb-6 border rounded"
      />

      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products?.map((elem) => (
          <Card key={elem.id} {...elem} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;

