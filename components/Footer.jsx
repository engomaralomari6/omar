import { portfolioData } from '../data/portfolioData';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container footer-inner">
                <p>
                    &copy; {currentYear} {portfolioData.name}. All rights reserved.
                </p>
                <p>Built with React &amp; Vite</p>
            </div>
        </footer>
    );
}