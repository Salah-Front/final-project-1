import { Card } from "react-bootstrap";
import { Link } from "react-router";
import "./Productscard.css";

export default function Productscard({ product }) {
  

  return (
    <Card className="p-4 bg-secondary">
      <div className="pruduct-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="pruducts-body">
        <h3 className="product-text">{product.title}</h3>
        <p className="product-text">{product.description}</p>
        <p>{product.price}</p>

        <button className="btn  w-100" 
        style={{
           backgroundColor: "rgba(16, 38, 148, 0.98)",
         }} 
        >
          <Link
            to={`/singleproduct/${product.id}`}   
            className="text-decoration-none text-light d-block w-100"
         >
            Details
          </Link>
        </button>
      </div>
    </Card>
  );
}
