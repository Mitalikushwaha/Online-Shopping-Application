import { Link } from "react-router-dom";

function Home() {
    return (
        <div>

            <h1>
                Welcome to Our Online Store 🛍️
            </h1>

            <p>
                Find amazing products at great prices.
            </p>

            <Link to="/products">
                <button>
                    Shop Now
                </button>
            </Link>

        </div>
    );
}

export default Home;