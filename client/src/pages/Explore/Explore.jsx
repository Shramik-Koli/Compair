import './Explore.css';
import ProductCard from '../../components/ProductCard/ProductCard';
function Explore() {
    return(
        <div className='explore-page'>
            <section className='explore-header'>
                <h1>Explore Products</h1>
                <p>Find the right product at the right price.</p>
            </section>

            <section className='search-area'>
                <input type="text" placeholder='Search products, brands or models...' />
                <button>Search</button>
            </section>

            <section className='results-layout'>
                <div className="filters-sidebar">
                    <h2>Filters</h2>
                    <div className="category">
                        <h3>Category</h3>

                        <div className="filter-option">
                            <input type="checkbox" id='electronics'/>
                            <label htmlFor="electronics">Electronics</label>
                        </div>

                        <div className="filter-option">
                            <input type="checkbox" id='fashion'/>
                            <label htmlFor="fashion">Fashion</label>
                        </div>

                         <div className="filter-option">
                            <input type="checkbox" id='beauty'/>
                            <label htmlFor="beauty">Beauty</label>
                        </div>

                         <div className="filter-option">
                            <input type="checkbox" id='home'/>
                            <label htmlFor="home">Home</label>
                        </div>
                    </div>

                    <div className="brand">
                        <h3>Brand</h3>
                        <div className="filter-option">
                            <input type="checkbox" id='samsung' />
                            <label htmlFor="samsung">Samsung</label>
                        </div>

                        <div className="filter-option">
                            <input type="checkbox" id='apple' />
                            <label htmlFor="apple">Apple</label>
                        </div>
                        <div className="filter-option">
                            <input type="checkbox" id='sony' />
                            <label htmlFor="sony">Sony</label>
                        </div>
                        <div className="filter-option">
                            <input type="checkbox" id='oneplus' />
                            <label htmlFor="oneplus">OnePlus</label>
                        </div>
                    </div>

                    <div className="price-range">
                        <h3>Price Range</h3>
                       <div className="price-inputs">
                            <div className="min-price">
                                <input type="number" placeholder='Enter minimum value' />
                            </div>
                            <div className="max-price">
                                <input type="number" placeholder='Enter maximum value' />
                            </div>
                       </div>
                    </div>

                    <div className="customer-rating">
                        <h3>Customer Rating</h3>
                         <div className="filter-option">
                            <input type="radio" name='rating' id='rating-4' value="4" />
                            <label htmlFor='rating-4'>4 stars & above</label>
                        </div>

                        <div className="filter-option">
                            <input type="radio" name='rating' id='rating-3' value="3" />
                            <label htmlFor='rating-3'>3 stars & above</label>
                        </div>

                        <div className="filter-option">
                            <input type="radio" name='rating' id='rating-2' value="2" />
                            <label htmlFor='rating-2'>2 stars & above</label>
                        </div>
                    </div>
                </div>

                <div className="product-results">
                    <div className="results-heading">
                        <h2>Search Results</h2>
                        <p>24 products found</p>
                        <select name="" id="">
                            <option value="relevance">Relevance</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Customer Rating</option>
                        </select>
                    </div>
                    <div className="product-grid">
                        <ProductCard/>
                        <ProductCard/>
                        <ProductCard/>
                        <ProductCard/>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Explore;