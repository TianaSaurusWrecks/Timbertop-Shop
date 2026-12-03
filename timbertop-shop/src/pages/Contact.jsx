// Contact.jsx

const Contact = () => {
    return (
        <main className="contact-page">
            <section className="contact-hero">
                <h1>Contact Us</h1>
                
            </section>

            <section className="contact-content">
                <div className="contact-info">
                    
                    <h3>Email</h3>
                    <p>info@timbertopunited.com.au</p>

                    <h3>Phone</h3>
                    <p>(03) 9000 0000</p>

                    <h3>Location</h3>
                    <p>Melbourne, Victoria, Australia</p>
                </div>

                <div className="contact-form-section">
                    <h2>Send Us a Message</h2>
                    <p>
                    Have a question?
                    We'd love to hear from you!
                    </p>

                    <form className="contact-form">
                        <label htmlFor="name">Name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Your name"
                        />

                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Your email address"
                        />

                        <label htmlFor="subject">Subject</label>
                        <input
                            type="text"
                            id="subject"
                            name="subject"
                            placeholder="What is your enquiry about?"
                        />

                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            placeholder="Write your message here..."
                        />

                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </section>
        </main>
    );
};

export default Contact;
