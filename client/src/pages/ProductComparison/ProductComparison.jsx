import ProductCard from '../../components/ProductCard/ProductCard';
import './ProductComparison.css';

function Productcomparison() {
    return(
        <div className='product-comparison'>
            <div className="product-overview">
                <div className="product-image">
                    <img src="" alt="" />
                </div>

                <div className="product-info">
                    <div className="product-brand">
                        <h2>Name</h2>
                        <p>Brand</p>
                    </div>

                    <div className="rating">
                        <p>Rating</p>
                    </div>

                    <div className="variant">
                        <h4>Selected Variant</h4>
                        <p>128 GB · Black</p>
                    </div>
                </div>

                <div className="product-price">
                    <label htmlFor="">Best Available Price</label>
                    <h2>₹24,999</h2>
                    <button>View Best Deal</button>
                </div>
            </div>


            <div className="retailer-comparison">
                <h3>Compare Online Prices</h3>
                <p>Find the best available deal across online retailers.</p>
                <div className="retailer-list">

                   <div className="retailer-card">
                        <div className="retailer-info">
                            <img src="" alt="" />
                            <h4>Amazon</h4>
                            <p>Sold by Amazon Retail</p>
                            <p>4.5 ★ Seller rating</p>
                        </div>

                        <div className="offer-details">
                            <p><strong>Price:</strong> ₹24,999</p>
                            <p><strong>Delivery:</strong> Tomorrow</p>
                            <p><strong>Availability:</strong> In Stock</p>
                        </div>

                        <div className="action">
                            <button>View Deal</button>
                        </div>
                   </div>



                   <div className="retailer-card">
                        <div className="retailer-info">
                            <img src="" alt="" />
                            <h4>Flipkart</h4>
                            <p>Sold by Flipkart Retail</p>
                            <p>4.3 ★ Seller rating</p>
                        </div>

                        <div className="offer-details">
                            <p><strong>Price:</strong> ₹26,999</p>
                            <p><strong>Delivery:</strong> Today</p>
                            <p><strong>Availability:</strong> In Stock</p>
                        </div>

                        <div className="action">
                            <button>View Deal</button>
                        </div>
                   </div>


                   <div className="retailer-card">
                        <div className="retailer-info">
                            <img src="" alt="" />
                            <h4>Croma</h4>
                            <p>Sold by Croma Retail</p>
                            <p>4.5 ★ Seller rating</p>
                        </div>

                        <div className="offer-details">
                            <p><strong>Price:</strong> ₹24,225</p>
                            <p><strong>Delivery:</strong> Tomorrow</p>
                            <p><strong>Availability:</strong> In Stock</p>
                        </div>

                        <div className="action">
                            <button>View Deal</button>
                        </div>
                   </div>

                </div>
            </div>


            <div className="similar-products">
                <h3>Similar Products</h3>
                <p>Explore similar products from other brands.</p>

                <div className="similar-products-list">
                    <ProductCard
                    name='Slim Fit Jeans'
                    price='₹2,499'
                    brand="Levis's"
                    variant='32 · Blue'
                    description='Classic slim-fit denim jeans'
                    />
                    <ProductCard
                    name="Regular Fit Jeans"
                    price="₹1,999"
                    brand="Roadster"
                    variant="32 · Black"
                    description="Comfortable everyday jeans"
                    />
                </div>
            </div>


            <div className="nearby-stores">
                <h3>Nearby Physical Stores</h3>
                <p>Compare prices and availability at stores near you.</p>

                <div className="store-list">
                    <div className="store-card">
                        <div className="store-info">
                            <h4>Croma - Kandivali</h4>
                            <p>Mahavir Nagar, Kandivali, Mumbai</p>
                        </div>

                        <div className="store-details">
                            <p><strong>Price: </strong> ₹28500</p>
                            <p><strong>Variant: </strong> 128 GB · Black</p>
                            <p><strong>Availability: </strong> Currently Out of Stock</p>
                        </div>

                        <div className="store-action">
                            <p>2km away</p>
                            <button>Get Directions</button>
                        </div> 

                    </div>
                    

                    <div className="store-card">

                        <div className="store-info">
                            <h4>RelianceDigital - Kandivali</h4>
                            <p>Kandivali West, Mumbai</p>
                        </div>
                        
                        <div className="store-details">
                            <p><strong>Price: </strong> ₹27999</p>
                            <p><strong>Variant: </strong> 128 GB · Black</p>
                            <p><strong>Availability: </strong> In Stock</p>
                        </div>

                        <div className="store-action">
                            <p>3.5km away</p>
                            <button>Get Directions</button>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default Productcomparison;