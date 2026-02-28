import React, { useRef, useState, MouseEvent } from 'react';
import useFadeIn from '../hooks/useFadeIn';
// FIX: The `CodeIcon` is not an exported member of './ui/Icons'. Replaced it with the available `CpuChipIcon` which is semantically appropriate.
import { GithubIcon, LinkIcon, BrainCircuitIcon, CpuChipIcon, LayersIcon } from './ui/Icons';
import { PROJECTS } from '../constants';
import { NavigationProps } from '../App';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode, delay?: number }> = ({ icon, title, children, delay = 0 }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    useFadeIn(cardRef, delay);

    const [glowStyle, setGlowStyle] = useState({});

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setGlowStyle({
            background: `radial-gradient(circle at ${x}px ${y}px, var(--glow), transparent 40%)`
        });
    };

    const handleMouseLeave = () => {
        setGlowStyle({});
    };

    const handleTouch = (e: React.TouchEvent<HTMLDivElement>) => {
        if (e.touches.length === 0) return;
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const touch = e.touches[0];
        const x = touch.clientX - rect.left;
        const y = touch.clientY - rect.top;
        setGlowStyle({
            background: `radial-gradient(circle at ${x}px ${y}px, var(--glow), transparent 40%)`
        });
    };

    const handleTouchEnd = () => {
        setGlowStyle({});
    };

    return (
        <div 
            ref={cardRef} 
            className="relative bg-gradient-to-br from-[var(--surface)] to-transparent p-6 rounded-xl border border-[var(--border)] opacity-0 overflow-hidden group transition-all duration-300 ease-out hover:border-[var(--accent)]/70 hover:-translate-y-1 hover:shadow-[0_0_20px_var(--glow)]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouch}
            onTouchMove={handleTouch}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={handleTouchEnd}
        >
            <div className="absolute inset-0 transition-all duration-300" style={glowStyle}></div>
            <div className="relative z-10">
                <div className="flex items-center gap-4 mb-3">
                    {icon}
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{title}</h3>
                </div>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{children}</p>
            </div>
        </div>
    );
};

const AgentBashPage: React.FC<NavigationProps> = ({ navigate }) => {
    const project = PROJECTS.find(p => p.slug === 'agentbash');

    const backLinkRef = useRef<HTMLAnchorElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const tagsRef = useRef<HTMLDivElement>(null);
    const descriptionRef = useRef<HTMLParagraphElement>(null);
    const linksContainerRef = useRef<HTMLDivElement>(null);
    const featuresHeaderRef = useRef<HTMLHeadingElement>(null);

    useFadeIn(backLinkRef);
    useFadeIn(titleRef, 100);
    useFadeIn(tagsRef, 200);
    useFadeIn(descriptionRef, 300);
    useFadeIn(linksContainerRef, 400);
    useFadeIn(featuresHeaderRef, 500);

    const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        navigate('');
    };

    if (!project) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p>Project not found.</p>
                <a href="#" onClick={handleBackClick} className="ml-4 text-[var(--accent)] hover:underline">Go back home</a>
            </div>
        );
    }
    
    const features = [
        { 
            icon: <LayersIcon className="w-6 h-6 text-[var(--accent)]" />, 
            title: "Multi-Agent Architecture", 
            description: "Uses a suite of specialized agents, each an expert in its domain (e.g., React, Docker, CI/CD), to handle complex, multi-faceted development tasks with precision."
        },
        { 
            icon: <CpuChipIcon className="w-6 h-6 text-[var(--accent)]" />, 
            title: "Full Application Generation", 
            description: "Generates a single, complete script that builds an entire project structure, installs dependencies, and writes all necessary code for a fully functional application from a high-level goal."
        },
        { 
            icon: <BrainCircuitIcon className="w-6 h-6 text-[var(--accent)]" />, 
            title: "Intelligent & Interactive Process", 
            description: "The AI analyzes your request, presents a clear, step-by-step plan for approval, generates the script, and can even assist with debugging."
        },
        { 
            icon: <GithubIcon className="w-6 h-6 text-[var(--accent)]" />, 
            title: "Developer-Focused Tools", 
            description: `Includes a "Script Book" to save and reuse scripts, and the ability to upload existing projects for AI-powered analysis, refactoring, or feature additions.`
        },
    ];

    return (
        <div className="relative z-10">
            <section className="min-h-screen pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-24">
                    <div className="max-w-4xl mx-auto">
                        <a ref={backLinkRef} href="#" onClick={handleBackClick} className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 opacity-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Back to Portfolio
                        </a>

                        <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[var(--text-primary)] mb-8 opacity-0">{project.title}</h1>
                        
                        <div ref={tagsRef} className="flex flex-wrap gap-2 mb-12 opacity-0">
                            {project.tags.map(tag => (
                                <span key={tag} className="bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-medium px-3 py-1 rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <div className="text-[var(--text-secondary)] text-base md:text-lg space-y-6">
                            <p ref={descriptionRef} className="text-lg sm:text-xl md:text-2xl text-[var(--text-primary)] leading-relaxed opacity-0">
                                {project.description}
                            </p>
                            
                            <div ref={linksContainerRef} className="!mt-8 opacity-0 flex items-center justify-between">
                                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                                    <GithubIcon className="w-4 h-4" /> View Source
                                </a>
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-dark)] font-medium transition-colors hover:underline">
                                        <LinkIcon className="w-4 h-4" /> Live Demo
                                    </a>
                                )}
                            </div>
                            
                            <h2 ref={featuresHeaderRef} className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] pt-8 border-t border-[var(--border)] !mt-12 opacity-0">Core Features</h2>
                            
                            <div className="grid md:grid-cols-2 gap-6">
                                {features.map((feature, index) => (
                                    <FeatureCard key={feature.title} icon={feature.icon} title={feature.title} delay={index * 150 + 600}>
                                        {feature.description}
                                    </FeatureCard>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AgentBashPage;