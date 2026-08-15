import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";


function ProductCard({ product }) {

    const dispatch = useDispatch();

    const navigate = useNavigate();


    const handleAddToCart = () => {

        dispatch({
            type: "ADD_TO_CART",
            payload: product
        });


        navigate("/cart");

    };


    return (

        <div className="product-card">

            <img
                src={product.image}
                alt={product.title}
            />

            <h2>
                {product.title}
            </h2>

            <p>
                ₹{product.price}
            </p>


            <button onClick={handleAddToCart}>

                Add to Cart

            </button>

        </div>

    );
}


export default ProductCard;