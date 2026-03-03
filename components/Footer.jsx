import { MessageCircle, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h2 className="footer-logo">M&A</h2>
                        <p className="footer-desc">
                            Transforming bedrooms across Pakistan with premium quality, luxurious bedsheets and bridal sets. Experience comfort like never before.
                        </p>
                        <div className="trust-badges">
                            <div className="trust-badge">
                                <ShieldCheck size={20} color="var(--color-accent)" />
                                <span>Secure Checkout</span>
                            </div>
                            <div className="trust-badge">
                                <MessageCircle size={20} color="#25D366" />
                                <span>24/7 Support</span>
                            </div>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul>
                            <li><a href="#collections">Shop Collections</a></li>
                            <li><a href="#new-arrivals">New Arrivals</a></li>
                            <li><a href="#wholesale">Wholesale Portal</a></li>
                            <li><a href="#about">About Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Customer Care</h4>
                        <ul>
                            <li><a href="#">Track Order</a></li>
                            <li><a href="#">Shipping Policy</a></li>
                            <li><a href="#">Returns & Exchanges</a></li>
                            <li><a href="#">FAQs</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4 className="footer-heading">Get in Touch</h4>
                        <ul>
                            <li><Phone size={18} /> +92 300 1234567</li>
                            <li><MessageCircle size={18} /> WhatsApp Us</li>
                            <li><Mail size={18} /> hello@mabedding.pk</li>
                            <li><MapPin size={18} /> Lahore, Pakistan</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} M&A Bedding. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
