
import React, { useRef, useState, MouseEvent } from 'react';
import useFadeIn from '../hooks/useFadeIn';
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

const getIcon = (iconKey: string) => {
    switch (iconKey) {
        case 'layers': return <LayersIcon className="w-6 h-6 text-[var(--accent)]" />;
        case 'cpu': return <CpuChipIcon className="w-6 h-6 text-[var(--accent)]" />;
        case 'brain': return <BrainCircuitIcon className="w-6 h-6 text-[var(--accent)]" />;
        case 'github': return <GithubIcon className="w-6 h-6 text-[var(--accent)]" />;
        case 'link': return <LinkIcon className="w-6 h-6 text-[var(--accent)]" />;
        default: return <LayersIcon className="w-6 h-6 text-[var(--accent)]" />;
    }
};

interface ProjectDetailPageProps extends NavigationProps {
    slug: string;
}

const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug, navigate }) => {
    const project = PROJECTS.find(p => p.slug === slug);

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
            <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--background)]">
                <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">404</h1>
                <p className="text-[var(--text-secondary)] mb-8">Construct not found in current sector.</p>
                <a href="#" onClick={handleBackClick} className="text-[var(--accent)] hover:underline">Return to Portfolio</a>
            </div>
        );
    }

    return (
        <div className="relative z-10 min-h-screen bg-[var(--background)]">
            <section className="pt-24 md:pt-32 pb-16">
                <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-24">
                    <div className="max-w-4xl mx-auto">
                        <a ref={backLinkRef} href="#" onClick={handleBackClick} className="group inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 opacity-0">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:-translate-x-1">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Back to Portfolio
                        </a>

                        <h1 ref={titleRef} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-[var(--text-primary)] mb-8 opacity-0 leading-tight">{project.title}</h1>
                        
                        <div ref={tagsRef} className="flex flex-wrap gap-2 mb-12 opacity-0">
                            {project.tags.map(tag => {
                                const isUnderDev = tag.toLowerCase().includes('under development');
                                return (
                                    <span 
                                        key={tag} 
                                        className={`text-xs font-medium px-3 py-1 rounded-full border transition-colors duration-300 ${
                                            isUnderDev 
                                            ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' 
                                            : 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/20'
                                        }`}
                                    >
                                        {tag}
                                    </span>
                                );
                            })}
                        </div>

                        <div className="text-[var(--text-secondary)] text-base md:text-lg space-y-12">
                            <p ref={descriptionRef} className="text-xl sm:text-2xl md:text-3xl text-[var(--text-primary)] font-light leading-relaxed opacity-0">
                                {project.description}
                            </p>
                            
                            <div ref={linksContainerRef} className="opacity-0 flex items-center justify-between py-6 border-y border-[var(--border)]">
                                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors font-medium">
                                    <GithubIcon className="w-5 h-5" /> View Source
                                </a>
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[var(--accent)] hover:text-[var(--accent-dark)] font-bold transition-colors hover:underline">
                                        <LinkIcon className="w-5 h-5" /> Launch Live Build
                                    </a>
                                )}
                            </div>
                            
                            {project.features && project.features.length > 0 && (
                                <>
                                    <h2 ref={featuresHeaderRef} className="text-3xl sm:text-4xl font-bold text-[var(--text-primary)] pt-4 !mt-16 opacity-0">Core Architecture</h2>
                                    <div className="grid md:grid-cols-2 gap-6 !mt-8">
                                        {project.features.map((feature, index) => (
                                            <FeatureCard 
                                                key={feature.title} 
                                                icon={getIcon(feature.icon)} 
                                                title={feature.title} 
                                                delay={index * 100 + 600}
                                            >
                                                {feature.description}
                                            </FeatureCard>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProjectDetailPage;
