    import "./Navbar.css";

    function Navbar() {
        return(
            <nav className="navbar">
                <h1>Compair</h1>

                <div className="navbar-links">
                    <a href="/home">Home</a>
                    <a href="/explore">Explore</a>
                    <a href="/about">About</a>
                </div>

                <button className="signin-btn">Sign In</button>
            </nav>
        )
    }

    export default Navbar;