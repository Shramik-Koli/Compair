import './ProductCard.css';

function ProductCard({name = "Unknown Product", price = "Price Unavailable", brand, description, variant, retailerCount}) {
    return(
        <div className="product-card">
            <div className="product-image">
                <img src="" alt="Hair dryer" />
            </div>

            <div className="product-details">
                <h3>{name}</h3>
                <p>{price}</p>
                {brand && <p>{brand}</p>}
                {variant && <p>{variant}</p>}
                {description && <p>{description}</p>}
                {retailerCount && <span>Available at {retailerCount} retailers</span>}
            </div>

            <button>Compare prices</button>
        </div>
    )
}

export default ProductCard;