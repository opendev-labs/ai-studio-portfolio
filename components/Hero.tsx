
import React, { useState, useEffect, useRef } from 'react';
import HeroBackground from './ui/HeroBackground';
import useFadeIn from '../hooks/useFadeIn';

const TypingEffect: React.FC<{ titles: string[] }> = ({ titles }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);
    const timeoutRef = useRef<number | null>(null);

    useEffect(() => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        const currentTitle = titles[index];
        
        // Handle end of typing
        if (subIndex >= currentTitle.length && !reverse) {
            timeoutRef.current = window.setTimeout(() => setReverse(true), 2000);
            return;
        }

        // Handle end of deleting
        if (subIndex <= 0 && reverse) {
            setReverse(false);
            setIndex((prev) => (prev + 1) % titles.length);
            return;
        }

        // Set timeout for next character
        timeoutRef.current = window.setTimeout(() => {
            if (reverse) {
                 // If the previous character is '>', find the matching '<' and jump
                if (currentTitle.charAt(subIndex - 1) === '>') {
                    const openingTagIndex = currentTitle.lastIndexOf('<', subIndex - 1);
                    if (openingTagIndex !== -1) {
                        setSubIndex(openingTagIndex);
                        return;
                    }
                }
                // Otherwise, just delete one character
                setSubIndex((prev) => prev - 1);
            } else {
                // If the current character is '<', find the matching '>' and jump
                if (currentTitle.charAt(subIndex) === '<') {
                    const closingTagIndex = currentTitle.indexOf('>', subIndex);
                    if (closingTagIndex !== -1) {
                        setSubIndex(closingTagIndex + 1);
                        return;
                    }
                }
                // Otherwise, just type one character
                setSubIndex((prev) => prev + 1);
            }
        }, reverse ? 75 : 120);

        return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
    }, [subIndex, index, reverse, titles]);
    
    const displayedHtml = titles[index].substring(0, subIndex);

    return (
        <span className="tracking-wide text-[var(--text-primary)]">
            <span dangerouslySetInnerHTML={{ __html: displayedHtml }} />
            <span className="opacity-50 animate-pulse font-bold">|</span>
        </span>
    );
};


const Hero: React.FC = () => {
    const titles = ["@iamyash.io", "Developer of AgentBash", "Founder of <span class=\"text-orange-500 font-semibold\">opendev-labs</span>", "AI Architect", "Software Developer", "Machine Learning", "Quantum Thinker", "Lucid Dreamer", "Digital Healer"];
    
    const introRef = useRef<HTMLDivElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);
    const h2Ref = useRef<HTMLHeadingElement>(null);
    const pRef = useRef<HTMLParagraphElement>(null);
    const buttonsRef = useRef<HTMLDivElement>(null);

    useFadeIn(introRef, 100);
    useFadeIn(h1Ref, 200);
    useFadeIn(h2Ref, 300);
    useFadeIn(pRef, 400);
    useFadeIn(buttonsRef, 500);

    const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
        e.preventDefault();
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen w-full flex items-center text-left pt-20 overflow-x-hidden">
            <HeroBackground />
            <div className="relative z-10 w-full container mx-auto px-4 sm:px-8 md:px-16 lg:px-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-12">
                
                {/* Left Side: Text Content */}
                <div className="md:max-w-3xl">
                    <div ref={introRef} className="mb-4 opacity-0">
                        <p className="text-sm md:text-base text-[var(--accent)] tracking-wider font-medium">
                            <span className="uppercase">YASH R .</span> (<a 
                                href="https://opendev-labs.github.io" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-orange-500 font-semibold hover:underline"
                            >
                                opendev-labs
                            </a>)
                        </p>
                    </div>
                    <h1 
                        ref={h1Ref}
                        className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tighter text-[var(--text-primary)] mb-6 hero-heading-effect opacity-0"
                    >
                       Transcending Code, Elevating Consciousness.
                    </h1>
                    <h2 
                        ref={h2Ref}
                        className="text-xl sm:text-2xl md:text-4xl text-[var(--text-secondary)] font-light h-10 sm:h-12 md:h-14 mb-2 opacity-0"
                    >
                        <TypingEffect titles={titles} />
                    </h2>
                    <p 
                        ref={pRef}
                        className="text-[var(--text-secondary)] text-base sm:text-lg leading-relaxed mb-8 opacity-0"
                    >
                        I craft digital tools for healing and share philosophies to elevate consciousness. Through my personal brand, I also guide men on how to master solitude, build unwavering consistency, and transmute heartbreak into strength.
                    </p>
                </div>
                
                {/* Right Side: Buttons */}
                <div 
                    ref={buttonsRef}
                    className="flex flex-col items-stretch md:items-end gap-6 w-full md:w-auto opacity-0"
                >
                    <a 
                        href="#contact"
                        onClick={(e) => scrollTo(e, '#contact')} 
                        className="group relative inline-flex items-center justify-center px-8 py-3 bg-black text-[var(--accent)] font-semibold rounded-lg shadow-[0_4px_14px_var(--shadow-color)] hover:shadow-[0_6px_20px_var(--shadow-color-hover)] transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
                    >
                        <span className="absolute inset-0 bg-[var(--accent)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-0 group-hover:scale-100 rounded-full"></span>
                        <span className="relative">Get In Touch</span>
                    </a>
                     <a 
                        href="#constructs"
                        onClick={(e) => scrollTo(e, '#constructs')}
                        className="group relative inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-300"
                    >
                        Explore Constructs
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Scroll Down Arrow - Robust horizontal centering */}
            <div className="absolute bottom-8 inset-x-0 flex justify-center z-20 pointer-events-none">
                <a 
                    href="#principle"
                    onClick={(e) => scrollTo(e, '#principle')}
                    className="pointer-events-auto animate-bounce-down"
                    aria-label="Scroll to next section"
                >
                    <svg 
                        className="w-8 h-8 text-[var(--accent)] transition-all duration-300 hover:scale-110 hover:drop-shadow-[0_0_8px_var(--glow)]"
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                </a>
            </div>
        </section>
    );
};

export default Hero;
