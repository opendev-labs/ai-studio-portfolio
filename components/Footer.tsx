import React, { useRef } from 'react';
import useFadeIn from '../hooks/useFadeIn';

const Footer: React.FC = () => {
    const footerContentRef = useRef<HTMLDivElement>(null);
    useFadeIn(footerContentRef);

    return (
        <footer className="relative z-10 py-8 text-center border-t border-[var(--border)]">
            <div ref={footerContentRef} className="opacity-0">
                <p className="text-sm text-[var(--text-secondary)]/60">
                    Designed & Built by Yash R (<span className="text-orange-500 font-medium">opendev-labs</span>) &copy; {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;