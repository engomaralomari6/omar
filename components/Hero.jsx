import { ArrowRight, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
    return (
        <section id="top" className="hero" aria-label="Introduction">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-top">
                        <div
                            className="hero-avatar"
                            role="img"
                            aria-label={`Monogram avatar for ${portfolioData.name}`}
                        >
                            {portfolioData.initials}
                        </div>

                        <span className="availability-badge">
                            <span className="availability-dot" aria-hidden="true" />
                            {portfolioData.availability}
                        </span>
                    </div>

                    <h1 className="hero-name">{portfolioData.name}</h1>
                    <p className="hero-role">{portfolioData.role}</p>
                    <p className="hero-bio">{portfolioData.bio}</p>

                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                            <ArrowRight size={17} aria-hidden="true" />
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            <Mail size={17} aria-hidden="true" />
                            Get in Touch
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}