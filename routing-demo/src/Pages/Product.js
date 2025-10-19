import { Link } from "react-router-dom";
import { products } from "./data";

export default function Product() {
  

  return (
    <div>
      <h2>All Products</h2>
     {products.map((items)=>(
        <p key={items.id}>
        <Link to={`/product/${items.id}`}>{items.name}</Link>
        </p>
     ))}
    </div>
  );
}