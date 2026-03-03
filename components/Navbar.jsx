import { ShoppingBag, Menu, User, Search } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
    return (
        <>
            <div className="announcement-bar">
                Fast & Reliable Delivery Across All Over Pakistan
            </div>
            <nav className="navbar">
                <div className="container navbar-container">
                    <button className="icon-btn mobile-menu">
                        <Menu size={24} />
                    </button>

                    <div className="brand">
                        <a href="/">M&A</a>
                    </div>

                    <ul className="nav-links">
                        <li><a href="#collections">Collections</a></li>
                        <li><a href="#new-arrivals">New Arrivals</a></li>
                        <li><a href="#wholesale">Wholesale</a></li>
                        <li><a href="#about">About</a></li>
                    </ul>

                    <div className="nav-actions">
                        <button className="icon-btn hide-mobile">
                            <Search size={22} />
                        </button>
                        <button className="icon-btn hide-mobile">
                            <User size={22} />
                        </button>
                        <button className="icon-btn cart-btn">
                            <ShoppingBag size={22} />
                            <span className="cart-count">0</span>
                        </button>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
