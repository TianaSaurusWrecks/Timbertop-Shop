import { Link } from 'react-router-dom';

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
                    <h1>Timbertop United</h1>
                    <p>Official Club Shop</p>
                    <Link to="/products">Shop Now</Link>
                </div>
            </section>
        </main>
    );
};

export default Home;