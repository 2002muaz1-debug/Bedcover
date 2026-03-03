import { CheckCircle2, ArrowRight } from 'lucide-react';
import './Wholesale.css';

const Wholesale = () => {
    return (
        <section id="wholesale" className="section wholesale-section">
            <div className="container">
                <div className="wholesale-grid">
                    <div className="wholesale-image-col animate-up">
                        <img
                            src="/wholesale_stack_1772450146986.png"
                            alt="M&A Wholesale Bedding Supply"
                            className="wholesale-img"
                        />
                    </div>
                    <div className="wholesale-content animate-up delay-200">
                        <span className="badge">B2B & Bulk Orders</span>
                        <h2 className="wholesale-title">Partner with M&A</h2>
                        <p className="wholesale-text">
                            We are a leading supplier of premium bedding across Pakistan. Whether you own a boutique hotel, a retail store, or need customized orders for a large establishment, our wholesale division offers unmatched quality and competitive pricing.
                        </p>

                        <ul className="wholesale-features">
                            <li><CheckCircle2 color="var(--color-primary)" size={20} /> High-capacity production lines</li>
                            <li><CheckCircle2 color="var(--color-primary)" size={20} /> Custom sizing and embroidery</li>
                            <li><CheckCircle2 color="var(--color-primary)" size={20} /> Reliable nationwide delivery</li>
                            <li><CheckCircle2 color="var(--color-primary)" size={20} /> Dedicated B2B account managers</li>
                        </ul>

                        <button className="btn btn-primary mt-4">
                            Request Wholesale Catalog <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Wholesale;
