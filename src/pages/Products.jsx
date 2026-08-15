import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/productAPI";


function Products() {

    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    useEffect(() => {

        const fetchProducts = async () => {

            try {

                const data = await getProducts();

                setProducts(data);

            } catch (error) {

                setError("Unable to load products");

            } finally {

                setLoading(false);

            }
        };


        fetchProducts();

    }, []);


    if (loading) {
        return <h2>Loading products...</h2>;
    }


    if (error) {
        return <h2>{error}</h2>;
    }


    return (

        <div>

            <h1>Products</h1>


            <div className="products-container">

                {products.map(product => (

                    <ProductCard
                        key={product.id}
                        product={product}
                    />

                ))}

            </div>

        </div>
    );
}


export default Products;