import React from 'react';
import '../styles/About.css';

const About = () => {
    return (
        <div className="about-container">
            <h1>About Our Cab Booking Service</h1>
            <div className="about-content">
                <section className="mission">
                    <h2>Our Mission</h2>
                    <p>We strive to provide reliable, safe, and convenient transportation services to our customers through our innovative cab booking platform.</p>
                </section>
                
                <section className="features">
                    <h2>Why Choose Us?</h2>
                    <ul>
                        <li>24/7 Service Availability</li>
                        <li>Professional Drivers</li>
                        <li>Competitive Rates</li>
                        <li>Safe and Comfortable Journey</li>
                        <li>Easy Online Booking</li>
                    </ul>
                </section>

                <section className="contact">
                    <h2>Contact Us</h2>
                    <p>Email: support@cabbooking.com</p>
                    <p>Phone: 1-800-CAB-BOOK</p>
                    <p>Address: 123 Transport Street, City, Country</p>
                </section>
            </div>
        </div>
    );
};

export default About;