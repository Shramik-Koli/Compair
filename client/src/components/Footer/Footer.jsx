
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-brand">
                <h2>Compair</h2>
                <p>Compare smarter. Buy better.</p>
                <p>Make informed shopping decisions with prices and product information from multiple retailers.</p>
            </div>

            <div className="footer-links">
                <h3>Quick Links</h3>
                <a href="/">Home</a>
                <a href="/explore">Explore</a>
                <a href="/about">About Us</a>
            </div>

            <div className="footer-categories">
                <h3>Categories</h3>
                <a href="/explore/electronics">Electronics</a>
                <a href="/explore/fashion">Fashion</a>
                <a href="/explore/beauty">Beauty</a>
                <a href="/explore/home">Home & Living</a>
            </div>

            <div className="footer-contact">
                <h3>Get in Touch</h3>
                <p>Have questions or suggestions?</p>
                <a href="mailto:hello@compair.com">Contact Us</a>
            </div>

            <div className="footer-bottom">
                <p>© 2026 Compair. All rights reserved.</p>
                <p>Compare smarter. Buy better.</p>
            </div>

        </footer>
    );
}

export default Footer;
