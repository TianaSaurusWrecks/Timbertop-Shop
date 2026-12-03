// About.jsx
import teamPhoto from '../assets/about-maximilian-muller-unsplash (1).jpg';
const About = () => {
    return (
        <main>
            <section className="about-hero">
                <h1>About Timbertop United</h1>
               
                
            </section>

            <section className="about-content">
                
                <p>
                    Timbertop United is a community-focused football club
                    built around teamwork, sportsmanship and a shared love
                    of football. 
                </p>

                <p>
                    Our official club merchandise lets supporters show
                    their Timbertop United pride. From club shirts and
                    hoodies to scarves and accessories, there's something
                    for every fan.
                </p>

                 <img
                    src={teamPhoto}
                    alt="Timbertop United football team standing together in a pre-match huddle"
                    className="about-team-photo"
                />
                
                

              
            </section>
        </main>
    );
};

export default About;
