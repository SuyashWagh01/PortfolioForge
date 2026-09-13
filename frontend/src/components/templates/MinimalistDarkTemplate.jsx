import React from 'react';
import { ExternalLink, Code, Briefcase, GraduationCap, Layout, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const MinimalistDarkTemplate = ({ portfolio, projects, experiences, skills, educations }) => {
    return (
        <div className="min-h-screen bg-[#0a0a0a] font-['Inter',sans-serif] text-slate-300 selection:bg-slate-700 selection:text-white">
            {/* Header / Hero Section */}
            <header className="pt-32 pb-24 px-6 border-b border-white/5">
                <div className="max-w-3xl mx-auto text-left animate-[fadeInUp_0.8s_ease-out]">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
                        {portfolio.title}
                    </h1>
                    {portfolio.description && (
                        <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed font-light">
                            {portfolio.description}
                        </p>
                    )}
                    
                    <div className="flex items-center gap-6">
                        {portfolio.githubUrl && (
                            <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors duration-300 flex items-center gap-2">
                                <FaGithub size={20} /> <span className="text-sm font-medium">GitHub</span>
                            </a>
                        )}
                        {portfolio.linkedinUrl && (
                            <a href={portfolio.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors duration-300 flex items-center gap-2">
                                <FaLinkedin size={20} /> <span className="text-sm font-medium">LinkedIn</span>
                            </a>
                        )}
                        {portfolio.leetcodeUrl && (
                            <a href={portfolio.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors duration-300 flex items-center gap-2">
                                <Code size={20} /> <span className="text-sm font-medium">LeetCode</span>
                            </a>
                        )}
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-6 py-20 space-y-32">
                
                {/* Experience Section */}
                {experiences.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
                        <h2 className="text-2xl font-semibold text-white mb-10 flex items-center gap-3">
                            <Briefcase size={20} className="text-slate-500"/> Experience
                        </h2>
                        <div className="space-y-12">
                            {experiences.map((exp) => (
                                <div key={exp.id} className="group border-l border-white/10 pl-6 hover:border-white/30 transition-colors duration-300">
                                    <h3 className="text-xl font-medium text-white mb-1">{exp.position}</h3>
                                    <h4 className="text-base text-slate-400 mb-2">{exp.company}</h4>
                                    <p className="text-xs text-slate-600 mb-4 tracking-widest uppercase">
                                        {exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - 
                                        {!exp.endDate ? ' Present' : (exp.endDate ? ` ${new Date(exp.endDate).getFullYear()}` : '')}
                                    </p>
                                    {exp.description && <p className="text-sm text-slate-400 leading-relaxed font-light">{exp.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Projects Section */}
                {projects.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
                        <h2 className="text-2xl font-semibold text-white mb-10 flex items-center gap-3">
                            <Layout size={20} className="text-slate-500"/> Selected Works
                        </h2>
                        <div className="space-y-16">
                            {projects.map(proj => (
                                <div key={proj.id} className="group">
                                    {proj.imageUrl && (
                                        <div className="w-full aspect-video bg-[#111] rounded-lg overflow-hidden mb-6 border border-white/5">
                                            <div className="w-full h-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100" style={{backgroundImage: `url(${proj.imageUrl})`}}></div>
                                        </div>
                                    )}
                                    <div>
                                        <h3 className="text-2xl font-medium text-white mb-3 flex items-center gap-3">
                                            {proj.title}
                                            {proj.liveUrl && (
                                                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
                                                    <ExternalLink size={16} />
                                                </a>
                                            )}
                                        </h3>
                                        <p className="text-slate-400 leading-relaxed font-light mb-4">{proj.description}</p>
                                        {proj.githubUrl && (
                                            <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-white transition-colors">
                                                <FaGithub size={16} /> View Source
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Skills Section */}
                {skills.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
                        <h2 className="text-2xl font-semibold text-white mb-10 flex items-center gap-3">
                            <Code size={20} className="text-slate-500"/> Technical Skills
                        </h2>
                        <div className="flex flex-wrap gap-3">
                            {skills.map(skill => (
                                <div key={skill.id} className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-slate-300 text-sm font-light hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                                    {skill.name} <span className="opacity-40 ml-2">{skill.proficiency}%</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Education Section */}
                {educations.length > 0 && (
                    <section className="animate-[fadeInUp_0.8s_ease-out_0.5s_both]">
                        <h2 className="text-2xl font-semibold text-white mb-10 flex items-center gap-3">
                            <GraduationCap size={20} className="text-slate-500"/> Education
                        </h2>
                        <div className="space-y-10">
                            {educations.map(edu => (
                                <div key={edu.id} className="border-l border-white/10 pl-6">
                                    <h3 className="text-xl font-medium text-white mb-1">{edu.degree}</h3>
                                    <h4 className="text-base text-slate-400 mb-2">{edu.institution}</h4>
                                    <p className="text-xs text-slate-600 uppercase tracking-widest mb-3">
                                        {edu.startDate ? new Date(edu.startDate).getFullYear() : ''} - 
                                        {edu.endDate ? ` ${new Date(edu.endDate).getFullYear()}` : ' Present'}
                                    </p>
                                    {edu.description && <p className="text-sm text-slate-400 font-light">{edu.description}</p>}
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
            
            <footer className="border-t border-white/5 py-12 text-center text-sm font-light text-slate-600 mt-20">
                <p>Designed with <Link to="/" className="hover:text-white transition-colors">PortfolioForge</Link></p>
            </footer>
        </div>
    );
};

export default MinimalistDarkTemplate;
