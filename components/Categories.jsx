import { ArrowRight } from 'lucide-react';
import './Categories.css';

const categories = [
    {
        id: 1,
        title: 'Everyday Cotton Sheets',
        image: '/cotton_sheets_1772450027559.png',
        link: '#cotton',
        colSpan: 1
    },
    {
        id: 2,
        title: 'Luxury Bridal Sets',
        image: '/bridal_set_1772450056904.png',
        link: '#bridal',
        colSpan: 2
    },
    {
        id: 3,
        title: 'Printed Bed Covers',
        image: '/printed_covers_1772450122155.png',
        link: '#printed',
        colSpan: 1
    }
];

const Categories = () => {
    return (
        <section id="collections" className="section section-light">
            <div className="container">
                <h2 className="section-title">Shop by Collection</h2>
                <p className="section-subtitle">
                    Discover our curated ranges crafted for every type of sleeper. From 100% breathable cotton for everyday comfort to opulent bridal sets for your special moments.
                </p>

                <div className="categories-grid">
                    {categories.map((cat) => (
                        <a href={cat.link} key={cat.id} className={`category-card col-span-${cat.colSpan}`}>
                            <div className="category-img-wrapper">
                                <img src={cat.image} alt={cat.title} className="category-img" />
                            </div>
                            <div className="category-content">
                                <h3 className="category-title">{cat.title}</h3>
                                <span className="category-link">Explore <ArrowRight size={16} /></span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
