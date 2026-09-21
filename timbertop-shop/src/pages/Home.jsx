
import ProductCard from '../components/ProductCard';
import shirt from '../assets/Shirt_TU.png';
import hoodie from '../assets/Hoodie_TU.png';
import scarf from '../assets/Scarf_TU.png';
import cap from '../assets/cap_TU.png';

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


const Home = () => {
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
                <ProductGrid>
                    <ProductCard
                        image={shirt}
                        name="Timbertop United Home Shirt"
                        price={79.99}
                        
                    />
                    <ProductCard
                        image={hoodie}
                        name="Timbertop United Hoodie"
                        price={139.99}
                        
                    />
                    <ProductCard
                        image={scarf}
                        name="Timbertop United Scarf"
                        price={49.99}
                        
                    />
                    <ProductCard
                        image={cap}
                        name="Timbertop United Cap"
                        price={44.99}
                    
                    />
                </ProductGrid>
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
                        <TestimonialText>"Authentic product and exactly as pictured!"</TestimonialText>
                        <ReviewerName>- Susan Lee</ReviewerName>
                    </TestimonialCard>
                </TestimonialGrid>
            </Testimonials>




        </main>
    );
};

export default Home;