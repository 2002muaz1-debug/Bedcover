import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-bg" style={{ backgroundImage: 'url(/hero_bedroom_1772449914070.png)' }}></div>
            <div className="hero-overlay"></div>

            <div className="container hero-content text-center">
                <span className="hero-badge animate-up">New Collection 2026</span>
                <h1 className="hero-title animate-up delay-100">
                    Transform Your Bedroom<br />with M&A
                </h1>
                <p className="hero-subtitle animate-up delay-200">
                    Experience the ultimate comfort with our premium collection of luxury bedsheets, bridal sets, and meticulously crafted covers.
                    Designed for elegance, made for sleep.
                </p>
                <div className="hero-actions animate-up delay-300">
                    <a href="#collections" className="btn btn-primary">Shop Now</a>
                    <a href="#wholesale" className="btn btn-outline" style={{ color: '#fff', borderColor: '#fff' }}>Wholesale Catalog</a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
