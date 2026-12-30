import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar({ theme, onToggleTheme }) {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = () => {
        setMenuOpen(false);
    };

    return (
        <header className="navbar">
            <div className="container navbar-inner">
                <a
                    href="#top"
                    className="navbar-brand"
                    aria-label={`${portfolioData.name} home`}
                >
                    <span className="navbar-brand-mark" aria-hidden="true">
                        {portfolioData.initials}
                    </span>
                    <span>{portfolioData.name}</span>
                </a>

                <nav aria-label="Primary navigation">
                    <ul className="navbar-links">
                        {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} className="navbar-link">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="navbar-actions">
                    <button
                        type="button"
                        className="icon-btn"
                        onClick={onToggleTheme}
                        aria-label={
                            theme === 'light'
                                ? 'Switch to dark mode'
                                : 'Switch to light mode'
                        }
                        title={
                            theme === 'light'
                                ? 'Switch to dark mode'
                                : 'Switch to light mode'
                        }
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>

                    <button
                        type="button"
                        className="icon-btn mobile-menu-btn"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            <nav
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className={`mobile-nav ${menuOpen ? 'open' : ''}`}
            >
                <ul className="mobile-nav-links">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                className="mobile-nav-link"
                                onClick={handleLinkClick}
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}