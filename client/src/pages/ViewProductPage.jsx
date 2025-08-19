import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function ViewProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:4001/products/${productId}`
        );
        setProduct(response.data.data);
      } catch (error) {
        console.error("Error fetching product:", err);
      }
    };

    fetchProduct(); 
  }, [productId]); 

  if (!product) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      <h1>View Product Page</h1>
      <div className="view-product-container">
        <h2>{product.name}</h2>
        <img src={product.image} alt={product.name} width="300" />
        <p>Price: {product.price}</p>
        <p>{product.description}</p>
      </div>
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewProductPage;
