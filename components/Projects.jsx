import { portfolioData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

export default function Projects() {
    return (
        <section id="projects" className="section" aria-labelledby="projects-heading">
            <div className="container">
                <div className="section-header">
                    <span className="section-eyebrow">Selected Work</span>
                    <h2 id="projects-heading" className="section-title">
                        Featured Projects
                    </h2>
                    <p className="section-subtitle">
                        A few projects that highlight my focus on clean architecture,
                        usability, and responsive engineering.
                    </p>
                </div>

                <div className="projects-grid">
                    {portfolioData.projects.map((project) => (
                        <ProjectCard key={project.title} project={project} />
                    ))}
                </div>
            </div>
        </section>
    );
}