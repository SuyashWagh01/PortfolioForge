import React from 'react';
import { ExternalLink, Code, Briefcase, GraduationCap, Layout, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const GlassmorphismTemplate = ({ portfolio, projects, experiences, skills, educations }) => {
    return (
        <div className="min-h-screen bg-slate-900 font-['Outfit',sans-serif] text-slate-100 overflow-hidden relative selection:bg-fuchsia-500 selection:text-white">
            {/* Animated Background Blobs */}
            <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/30 blur-[120px] pointer-events-none animate-pulse"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[150px] pointer-events-none"></div>
            <div className="fixed top-[40%] left-[30%] w-[30%] h-[30%] rounded-full bg-pink-500/20 blur-[100px] pointer-events-none animate-pulse" style={{animationDelay: '2s'}}></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 py-20 space-y-24">
                {/* Header / Hero Section */}
                <header className="relative p-10 md:p-16 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl animate-[fadeInUp_0.8s_ease-out]">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-fuchsia-300 font-medium text-sm mb-8 border border-white/5 backdrop-blur-md">
                        <Sparkles size={16} />
                        Premium Portfolio
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-6">
                        {portfolio.title}
                    </h1>
                    {portfolio.description && (
                        <p className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
                            {portfolio.description}
                        </p>
                    )}
                    
                    <div className="flex items-center gap-4">
                        {portfolio.githubUrl && (
                            <a href={portfolio.githubUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all duration-300 border border-white/10 backdrop-blur-sm">
                                <FaGithub size={22} />
                            </a>
                        )}
                        {portfolio.linkedinUrl && (
                            <a href={portfolio.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-blue-500/50 hover:border-blue-500 transition-all duration-300 border border-white/10 backdrop-blur-sm">
                                <FaLinkedin size={22} />
                            </a>
                        )}
                        {portfolio.leetcodeUrl && (
                            <a href={portfolio.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-amber-500/50 hover:border-amber-500 transition-all duration-300 border border-white/10 backdrop-blur-sm">
                                <Code size={22} />
                            </a>
                        )}
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column (Experience & Education) */}
                    <div className="lg:col-span-5 space-y-8">
                        {/* Experience */}
                        {experiences.length > 0 && (
                            <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-500/30">
                                        <Briefcase size={20} />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white">Experience</h2>
                                </div>
                                <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
                                    {experiences.map((exp) => (
                                        <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/50 bg-slate-800 text-slate-300 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow"></div>
                                            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300">
                                                <h3 className="font-bold text-white">{exp.position}</h3>
                                                <h4 className="text-sm text-purple-300 mb-1">{exp.company}</h4>
                                                <div className="text-xs text-slate-400 mb-2">
                                                    {exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - {!exp.endDate ? 'Present' : new Date(exp.endDate).getFullYear()}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Education */}
                        {educations.length > 0 && (
                            <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center border border-blue-500/30">
                                        <GraduationCap size={20} />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white">Education</h2>
                                </div>
                                <div className="space-y-6">
                                    {educations.map(edu => (
                                        <div key={edu.id} className="p-4 rounded-xl bg-white/5 border border-white/10">
                                            <h3 className="font-bold text-white">{edu.degree}</h3>
                                            <h4 className="text-sm text-blue-300 mb-1">{edu.institution}</h4>
                                            <div className="text-xs text-slate-400">
                                                {edu.startDate ? new Date(edu.startDate).getFullYear() : ''} - {edu.endDate ? new Date(edu.endDate).getFullYear() : 'Present'}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Column (Projects & Skills) */}
                    <div className="lg:col-span-7 space-y-8">
                        {/* Projects */}
                        {projects.length > 0 && (
                            <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-300 flex items-center justify-center border border-pink-500/30">
                                        <Layout size={20} />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white">Projects</h2>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    {projects.map(proj => (
                                        <div key={proj.id} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-black/20">
                                            {proj.imageUrl && (
                                                <div className="h-40 w-full overflow-hidden">
                                                    <div className="w-full h-full bg-cover bg-center transform group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100" style={{backgroundImage: `url(${proj.imageUrl})`}}></div>
                                                </div>
                                            )}
                                            <div className="p-5">
                                                <h3 className="text-xl font-bold text-white mb-2">{proj.title}</h3>
                                                <p className="text-sm text-slate-400 mb-4 line-clamp-2">{proj.description}</p>
                                                <div className="flex gap-3">
                                                    {proj.liveUrl && (
                                                        <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/10 text-white hover:bg-pink-500 hover:text-white transition-colors border border-white/5">
                                                            <ExternalLink size={16} />
                                                        </a>
                                                    )}
                                                    {proj.githubUrl && (
                                                        <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-white/10 text-white hover:bg-white hover:text-black transition-colors border border-white/5">
                                                            <FaGithub size={16} />
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Skills */}
                        {skills.length > 0 && (
                            <section className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center border border-emerald-500/30">
                                        <Code size={20} />
                                    </div>
                                    <h2 className="text-2xl font-semibold text-white">Skills</h2>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {skills.map(skill => (
                                        <div key={skill.id} className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white text-sm font-medium hover:bg-white/10 hover:-translate-y-1 transition-all duration-300 shadow-lg backdrop-blur-md">
                                            {skill.name}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                </div>

                <footer className="text-center text-slate-500 text-sm font-light">
                    Premium Template by <Link to="/" className="text-fuchsia-400 hover:text-fuchsia-300 transition-colors">PortfolioForge</Link>
                </footer>
            </div>
        </div>
    );
};

export default GlassmorphismTemplate;
