
import React, { useRef } from 'react';
import useFadeIn from '../hooks/useFadeIn';

const SectionHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => {
    const headerRef = useRef<HTMLDivElement>(null);
    useFadeIn(headerRef);
    
    return (
        <div ref={headerRef} className="mb-12 text-center opacity-0">
            <p className="text-sm tracking-widest text-[var(--accent)] uppercase font-semibold mb-2">{subtitle}</p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">{title}</h2>
        </div>
    );
};

const About: React.FC = () => {
    const contentRef = useRef<HTMLDivElement>(null);
    useFadeIn(contentRef, 150);

    return (
        <section id="principle" className="py-20 md:py-32">
            <div className="container mx-auto px-4 sm:px-8 md:px-16 lg:px-24">
                <div className="max-w-3xl mx-auto">
                    <SectionHeader title="My Approach." subtitle="Philosophy & Process" />
                    <div 
                        ref={contentRef}
                        className="space-y-10 text-center text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed opacity-0"
                    >
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">Principled Engineering</h3>
                            <p>
                                I am a self-taught software architect with a passion for transforming complex challenges into elegant, high-performance digital solutions. My process is rooted in a continuous cycle of deep learning and focused development, allowing me to build robust and intuitive applications.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">Full-Stack Ownership</h3>
                            <p>
                               I take full ownership of the development lifecycle, from initial concept and architecture to deployment and iteration. This portfolio was engineered from the ground up, showcasing my commitment to craftsmanship and end-to-end project execution.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-3">Impact-Driven Development</h3>
                            <p>
                                I believe that the best code serves a clear purpose. My work is focused on building meaningful tools that not only solve technical problems but also provide genuine value to users. I specialize in creating applications that are both powerful and user-centric.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
