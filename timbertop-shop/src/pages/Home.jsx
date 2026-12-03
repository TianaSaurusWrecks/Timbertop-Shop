import API_URL from '../config/api';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';

import {
    FeaturedProducts,
    FeaturedHeading,
    ProductGrid,
    ShopButton,
    Testimonials,
    TestimonialsHeading,
    TestimonialGrid,
    TestimonialCard,
    TestimonialText,
    ReviewerName,
} from '../styles/Home.styles';

// Products to display in the featured section
const featuredProductNames = [
    'Timbertop United Home Shirt',
    'Timbertop United Hoodie',
    'Timbertop United Scarf',
    'Timbertop United Cap'
];

const Home = () => {

    const [products, setProducts] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    // Retrieve products from the REST API
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    fetch(`${API_URL}/api/products`)
                );

                if (!response.ok) {
                    throw new Error('Unable to retrieve products');
                }

                const data = await response.json();
                setProducts(data);

            } catch (error) {
                console.error('Error fetching featured products:', error);
                setError('Unable to load featured products. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Select the four featured products from the API results
    const featuredProducts = featuredProductNames
        .map(name => products.find(product => product.name === name))
        .filter(Boolean);
    return (
        <main>
            <section className="hero">
                <div className="video-clipper">
                    <video
                    
                    className="hero-video"
                    autoPlay
                    muted
                    playsInline
                    loop
                    >
                        <source 
                        src="https://res.cloudinary.com/df0ypawoo/video/upload/v1786591934/Field1_vzfxww.mp4"
                        type="video/mp4"
                        />
                    </video>
                </div>

                <div className="hero-content">
                    {/* <h2>Timbertop United</h2> */}
                    <p>Timbertop United Official Club Merchandise</p>
                    <ShopButton to="/products">Shop Now</ShopButton>
                </div>
            </section>

            {/* Featured Products Section */}
            <FeaturedProducts>
                <FeaturedHeading>Featured Products</FeaturedHeading>
                {loading && <p>Loading featured products...</p>}

                {error && <p>{error}</p>}

                {!loading && !error && (
                <ProductGrid>
                   {featuredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                price={product.price}
                                image={product.image}
                                stock={product.stock}
                            />
                        ))} 
                </ProductGrid>
                )}

                {!loading && !error && featuredProducts.length === 0 && (
                    <p>No featured products are currently available.</p>
                )}
            </FeaturedProducts>
            

            {/* Testimonials section */}
            <Testimonials>
                <TestimonialsHeading>What Our Customers Say</TestimonialsHeading>
                <TestimonialGrid>
                    <TestimonialCard>
                        <TestimonialText>"Very happy with my purchase!"</TestimonialText>
                        <ReviewerName>- John Kemp</ReviewerName>
                    </TestimonialCard>
                    
                    <TestimonialCard>
                        <TestimonialText>"Fast shipping and great service!"</TestimonialText>
                        <ReviewerName>- Mary Lou</ReviewerName>
                    </TestimonialCard>
                    <TestimonialCard>
                        <TestimonialText>"Authentic & lovely product!"</TestimonialText>
                        <ReviewerName>- Susan Lee</ReviewerName>
                    </TestimonialCard>
                </TestimonialGrid>
            </Testimonials>




        </main>
    );
};

export default Home;