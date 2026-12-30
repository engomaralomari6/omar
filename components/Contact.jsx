import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function GitHubIcon() {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
    );
}

export default function Contact() {
    const [copied, setCopied] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const handleCopyEmail = async () => {
        try {
            await navigator.clipboard.writeText(portfolioData.email);
        } catch {
            const textarea = document.createElement('textarea');
            textarea.value = portfolioData.email;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'absolute';
            textarea.style.left = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
        }

        setCopied(true);
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section id="contact" className="section" aria-labelledby="contact-heading">
            <div className="container">
                <div className="contact-card">
                    <div>
                        <span className="section-eyebrow">Contact</span>
                        <h2 id="contact-heading" className="section-title">
                            Let&apos;s Work Together
                        </h2>
                        <p className="section-subtitle">{portfolioData.contactMessage}</p>
                    </div>

                    <p className="contact-email-display">{portfolioData.email}</p>

                    <div className="contact-actions">
                        <a
                            href={`mailto:${portfolioData.email}`}
                            className="btn btn-primary"
                            aria-label={`Send an email to ${portfolioData.email}`}
                        >
                            <Mail size={17} aria-hidden="true" />
                            Send Email
                        </a>

                        <button
                            type="button"
                            onClick={handleCopyEmail}
                            className={`btn btn-secondary ${copied ? 'btn-copied' : ''}`}
                            aria-live="polite"
                            aria-label="Copy email address to clipboard"
                        >
                            {copied ? (
                                <>
                                    <Check size={17} aria-hidden="true" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy size={17} aria-hidden="true" />
                                    Copy Email
                                </>
                            )}
                        </button>

                        <a
                            href={portfolioData.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                            aria-label="Open GitHub profile"
                        >
                            <GitHubIcon />
                            GitHub
                        </a>

                        <a
                            href={portfolioData.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                            aria-label="Open LinkedIn profile"
                        >
                            <LinkedInIcon />
                            LinkedIn
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}