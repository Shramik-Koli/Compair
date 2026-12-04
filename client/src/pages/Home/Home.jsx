import './Home.css';
import ProductCard from '../../components/ProductCard/ProductCard';

function Home() {
    return(
       <div className="home-page">

            <section className="hero-section">
                <div className="tagline">
                    <h2>Compare before you buy.</h2>
                    <p>An intelligent product discovery and price comparison platform</p>
                </div>
                
                <div className="search-bar">
                    <input type="text" placeholder='Search products...' />
                </div>
            </section>


                <section className="popular-categories">
                    <h2>Popular categories</h2>
                    <div className="category-list">
                        <button>Electronics</button>
                        <button>Fashion</button>
                        <button>Beauty</button>
                        <button>Home</button>
                    </div>
                </section>


                <section className="trending-products">
                    <h2>Trending Products</h2>
                    <div className="trending-list">
                    <ProductCard
                        name="Nike Air Force 1"
                        price="₹7,499"
                        brand="Nike"
                        variant="UK 8 · White"
                        description="Classic everyday sneakers"
                        retailerCount={4}
                    />
                    <ProductCard
                        name="iPhone 18 pro"
                        price="₹1,50,000"
                        brand="Apple"
                        variant="Pro"
                        description="Best compact phone"
                        retailerCount={3}
                    />
                     <ProductCard
                        price="₹23,000"
                        brand="Diesel"
                        variant="Jeans"
                        description="Best jeans"
                        retailerCount={1}
                    />
                     <ProductCard
                        price="₹23,000"
                        brand="Diesel"
                        variant="Jeans"
                        description="Best jeans"
                        retailerCount={1}
                    />
                    </div>
                </section>


                <section className='how-it-works'>
                    <h2>How Compair Works</h2>
                    <div className="steps-container">
                        <div className="step">
                            <span>01</span>
                            <h3>Search for a product</h3>
                            <p>Find the product you're looking for</p>
                        </div>
                        <div className="step">
                            <span>02</span>
                            <h3>Compare prices</h3>
                            <p>See how prices compare across retailers.</p>
                        </div>
                        <div className="step">
                            <span>03</span>
                            <h3>Choose the best deal</h3>
                            <p>Choose the deal that works best for you.</p>
                        </div>
                    </div>
                </section>

                <section className='why-compair'>
                    <h2>Why Compair?</h2>
                    <div className="features-container">
                        <div className="feature">
                            <h3>Compare Across Retailers</h3>
                            <p>Find prices from multiple sellers in one place.</p>
                        </div>
                        <div className="feature">
                            <h3>Discover Trusted Sellers</h3>
                            <p>Make informed decisions with seller information.</p>
                        </div>
                        <div className="feature">
                            <h3>Make Smarter Choices</h3>
                            <p>Compare deals and product details before buying.</p>
                        </div>
                    </div>
                </section>

       </div>
    )
}

export default Home;